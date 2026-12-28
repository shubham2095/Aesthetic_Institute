const jsonColumn = require('../utils/jsonColumn');

module.exports = (define) => define('Conference', { data: jsonColumn('data', { allowNull: false }) }, 'conference_data');
