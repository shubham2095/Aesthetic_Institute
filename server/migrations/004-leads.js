const { createTable, string, text, flag, DataTypes } = require('../utils/migrationHelpers');

// Everything visitors send from the website
module.exports = {
  async up(queryInterface) {
    const person = () => ({ email: string(255, true), phone: string(20, true) });
    const status = () => ({ ...string(20, true), defaultValue: 'pending' });
    await createTable(queryInterface, 'inquiries', {
      full_name: string(255, true),
      ...person(),
      course_id: { type: DataTypes.CHAR(24), allowNull: true, references: { model: 'courses', key: 'id' }, onDelete: 'SET NULL' },
      custom_course_interest: string(),
      message: text(true),
      is_read: flag(false),
    });
    await createTable(queryInterface, 'faccon_inquiries', {
      name: string(255, true),
      ...person(),
      title: string(255, true),
      category: string(50, true),
      status: status(),
    });
    await createTable(queryInterface, 'enrollments', {
      full_name: string(255, true),
      ...person(),
      qualification: string(255, true),
      city: string(255, true),
      address: text(true),
      status: status(),
    });
  },
  async down(queryInterface) {
    for (const table of ['enrollments', 'faccon_inquiries', 'inquiries']) await queryInterface.dropTable(table);
  },
};
