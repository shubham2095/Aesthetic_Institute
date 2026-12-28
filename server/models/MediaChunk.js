const sequelize = require('../config/db');

// No id of its own: a piece is identified by its file and position
module.exports = (define, T) =>
  sequelize.define(
    'MediaChunk',
    {
      mediaId: { type: T.CHAR(24), primaryKey: true },
      seq: { type: T.INTEGER.UNSIGNED, primaryKey: true },
      data: { type: T.BLOB('medium'), allowNull: false },
    },
    { tableName: 'media_chunks', timestamps: false },
  );
