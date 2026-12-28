const { createTable, string, DataTypes } = require('../utils/migrationHelpers');

module.exports = {
  async up(queryInterface) {
    await createTable(queryInterface, 'users', {
      name: string(150, true),
      email: { ...string(191, true), unique: true },
      password_hash: string(100, true),
      password_changed_at: { type: DataTypes.DATE, allowNull: true },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('users');
  },
};
