const jsonColumn = require('../utils/jsonColumn');

module.exports = (define, T) =>
  define('Setting', {
    key: { type: T.STRING(191), allowNull: false, unique: true },
    value: jsonColumn('value', { allowNull: false }),
  }, 'settings');
