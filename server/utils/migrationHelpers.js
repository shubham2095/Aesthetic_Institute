const { DataTypes } = require('sequelize');

const tableOptions = { charset: 'utf8mb4', collate: 'utf8mb4_unicode_ci' };
const id = () => ({ id: { type: DataTypes.CHAR(24), primaryKey: true } });
const timestamps = () => ({
  created_at: { type: DataTypes.DATE(3), allowNull: false },
  updated_at: { type: DataTypes.DATE(3), allowNull: false },
});
const string = (length = 255, required = false) => ({ type: DataTypes.STRING(length), allowNull: !required });
const text = (required = false) => ({ type: DataTypes.TEXT, allowNull: !required });
const longText = (required = false) => ({ type: DataTypes.TEXT('long'), allowNull: !required });
const flag = (defaultValue) => ({ type: DataTypes.BOOLEAN, allowNull: false, defaultValue });

const createTable = (queryInterface, name, columns) =>
  queryInterface.createTable(name, { ...id(), ...columns, ...timestamps() }, tableOptions);

module.exports = { DataTypes, tableOptions, id, timestamps, string, text, longText, flag, createTable };
