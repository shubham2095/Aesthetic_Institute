// A Date passed to a raw query would be written in local time; these columns hold UTC
const utc = (value) => new Date(value).toISOString().replace('T', ' ').replace('Z', '');

/**
 * Creates a row only if none matches `where`, so seeding again never overwrites edits made in the admin.
 * The original dates are kept because lists are ordered by them.
 */
const createOnce = async (Model, where, values) => {
  if (await Model.findOne({ where })) return false;
  const { createdAt, updatedAt, ...data } = values;
  const row = await Model.create({ ...data, ...where });
  if (createdAt) {
    await Model.sequelize.query(`UPDATE \`${Model.tableName}\` SET created_at = ?, updated_at = ? WHERE id = ?`, {
      replacements: [utc(createdAt), utc(updatedAt || createdAt), row.id],
    });
  }
  return true;
};

module.exports = { createOnce, utc };
