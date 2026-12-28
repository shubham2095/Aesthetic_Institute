const { DataTypes } = require('sequelize');

// MariaDB and MySQL treat the JSON type differently, so JSON is kept as text
const jsonColumn = (name, options = {}) => ({
  type: DataTypes.TEXT('long'),
  ...options,
  get() {
    const raw = this.getDataValue(name);
    return raw === null || raw === undefined ? raw : JSON.parse(raw);
  },
  set(value) {
    this.setDataValue(name, value === null || value === undefined ? null : JSON.stringify(value));
  },
});

module.exports = jsonColumn;
