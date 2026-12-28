const { createTable, tableOptions, DataTypes, string } = require('../utils/migrationHelpers');

// Images and video live in the database. A file is cut into small pieces so that
// every query stays under MySQL's max_allowed_packet (1 MB on a default XAMPP).
module.exports = {
  async up(queryInterface) {
    await createTable(queryInterface, 'media', {
      path: { type: DataTypes.STRING(191).BINARY, allowNull: false, unique: true },
      mime: string(100, true),
      size: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      checksum: string(40, true),
    });
    await queryInterface.createTable(
      'media_chunks',
      {
        media_id: {
          type: DataTypes.CHAR(24),
          primaryKey: true,
          references: { model: 'media', key: 'id' },
          onDelete: 'CASCADE',
        },
        seq: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true },
        data: { type: DataTypes.BLOB('medium'), allowNull: false },
      },
      tableOptions,
    );
  },
  async down(queryInterface) {
    await queryInterface.dropTable('media_chunks');
    await queryInterface.dropTable('media');
  },
};
