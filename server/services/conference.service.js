// The FACCON page is one free-form document
const { Conference } = require('../models');
const ApiError = require('../utils/ApiError');

const present = (row) => ({ ...row.data, _id: row.id, createdAt: row.createdAt, updatedAt: row.updatedAt });
const current = () => Conference.findOne({ order: [['createdAt', 'DESC']] });

const get = async () => {
  const row = await current();
  if (!row) throw ApiError.notFound('Conference data not found');
  return present(row);
};

const save = async ({ _id, createdAt, updatedAt, __v, ...changes }) => {
  const row = await current();
  return present(row ? await row.update({ data: { ...row.data, ...changes } }) : await Conference.create({ data: changes }));
};

module.exports = { get, save };
