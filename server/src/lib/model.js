import { randomBytes } from 'node:crypto';
import { query } from '../db.js';

export const newId = () => randomBytes(12).toString('hex');

export const slugify = (text = '') =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const encode = (type, value) => {
  if (value === undefined || value === null) return null;
  if (type === 'json') return JSON.stringify(value);
  if (type === 'date') return new Date(value);
  return value;
};

const decode = (type, value) => {
  if (type === 'json') return JSON.parse(value);
  if (type === 'bool') return Boolean(value);
  if (type === 'number') return Number(value);
  return value;
};

// A small table wrapper. Rows come back with the same shape the old MongoDB API used.
export const defineModel = (table, fields) => {
  const columns = { ...fields, createdAt: 'date', updatedAt: 'date' };

  const toDoc = (row) => {
    if (!row) return null;
    const doc = { _id: row.id };
    for (const [name, type] of Object.entries(columns)) {
      if (row[name] !== null && row[name] !== undefined) doc[name] = decode(type, row[name]);
    }
    return doc;
  };

  // Column names only ever come from the definition above, values are always parameters
  const conditions = (where) => {
    const entries = Object.entries(where).filter(([name, value]) => value !== undefined && (name === 'id' || name in columns));
    const sql = entries.map(([name, value]) => (value === null ? `\`${name}\` IS NULL` : `\`${name}\` = ?`));
    return { sql, params: entries.filter(([, value]) => value !== null).map(([, value]) => value) };
  };

  const model = {
    async find(where = {}, { order = 'createdAt DESC', limit, offset = 0, extra } = {}) {
      const { sql, params } = conditions(where);
      if (extra) {
        sql.push(extra.sql);
        params.push(...extra.params);
      }
      let statement = `SELECT * FROM \`${table}\`${sql.length ? ` WHERE ${sql.join(' AND ')}` : ''} ORDER BY ${order}`;
      if (limit) {
        statement += ' LIMIT ? OFFSET ?';
        params.push(limit, offset);
      }
      return (await query(statement, params)).map(toDoc);
    },

    async count(where = {}, extra) {
      const { sql, params } = conditions(where);
      if (extra) {
        sql.push(extra.sql);
        params.push(...extra.params);
      }
      const [row] = await query(`SELECT COUNT(*) AS total FROM \`${table}\`${sql.length ? ` WHERE ${sql.join(' AND ')}` : ''}`, params);
      return row.total;
    },

    async findOne(where) {
      return (await model.find(where, { limit: 1 }))[0] || null;
    },

    findById(id) {
      return model.findOne({ id: String(id) });
    },

    async create(data) {
      const now = new Date();
      const id = data._id || newId();
      const row = { createdAt: now, updatedAt: now };
      for (const [name, type] of Object.entries(columns)) {
        if (data[name] !== undefined) row[name] = encode(type, data[name]);
      }
      await query(`INSERT INTO \`${table}\` SET ?`, [{ id, ...row }]);
      return model.findById(id);
    },

    async update(id, data) {
      const row = { updatedAt: new Date() };
      for (const [name, type] of Object.entries(fields)) {
        if (data[name] !== undefined) row[name] = encode(type, data[name]);
      }
      await query(`UPDATE \`${table}\` SET ? WHERE id = ?`, [row, String(id)]);
      return model.findById(id);
    },

    async remove(id) {
      const result = await query(`DELETE FROM \`${table}\` WHERE id = ?`, [String(id)]);
      return result.affectedRows > 0;
    },
  };

  return model;
};
