const { Op } = require('sequelize');
const { Certificate, sequelize } = require('../models');
const ApiError = require('../utils/ApiError');
const createCrud = require('./crud.factory');

const crud = createCrud({ Model: Certificate, label: 'Certificate' });
const like = (text) => `%${text.replace(/[\\%_]/g, '\\$&')}%`;

// I, l and 1 look alike on printed certificates, so treat them as the same
const sameNumber = (number) =>
  sequelize.where(
    sequelize.fn('REPLACE', sequelize.fn('REPLACE', sequelize.fn('LOWER', sequelize.col('certificate_number')), 'i', '1'), 'l', '1'),
    number.toLowerCase().replace(/[il]/g, '1'),
  );

const search = (term) =>
  crud.list(term ? { where: { [Op.or]: [{ name: { [Op.like]: like(term) } }, { certificateNumber: { [Op.like]: like(term) } }] } } : {});

const verify = async ({ certificateNumber, certificateNo, name }) => {
  const number = String(certificateNumber || certificateNo || '').trim();
  const person = String(name || '').trim();
  if (!number) throw ApiError.badRequest('Please provide the certificate number');

  let matches = person ? await crud.list({ where: { [Op.and]: [sameNumber(number), { name: { [Op.like]: like(person) } }] } }) : [];
  if (!matches.length) matches = await crud.list({ where: sameNumber(number) });
  if (!matches.length) throw ApiError.notFound('No certificate found matching the provided details.');
  return matches;
};

module.exports = { ...crud, search, verify };
