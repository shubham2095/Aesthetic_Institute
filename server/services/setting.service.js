// Website content: one row per page section, edited in Admin > Website Content
const { Setting } = require('../models');
const ApiError = require('../utils/ApiError');

const all = async () => Object.fromEntries((await Setting.findAll({ order: [['key', 'ASC']] })).map((row) => [row.key, row.value]));

// Only existing sections can be changed, and their fields stay the same kind of thing
const update = async (key, value) => {
  const row = await Setting.findOne({ where: { key } });
  if (!row) throw ApiError.notFound('Section not found');
  for (const [field, old] of Object.entries(row.value)) {
    const next = value[field];
    if (next === undefined || Array.isArray(next) !== Array.isArray(old) || typeof next !== typeof old) {
      throw ApiError.badRequest(`"${field}" is missing or has the wrong type`);
    }
  }
  await row.update({ value });
  return row.value;
};

module.exports = { all, update };
