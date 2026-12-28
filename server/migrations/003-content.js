const { createTable, string, text, longText, flag, DataTypes } = require('../utils/migrationHelpers');

module.exports = {
  async up(queryInterface) {
    await createTable(queryInterface, 'courses', {
      title: string(255, true),
      course_name: string(),
      slug: { ...string(191), unique: true },
      sub_title: string(),
      parent_course: string(),
      is_parent_course: flag(false),
      is_mfa_course: flag(false),
      badge: string(),
      certificate_badge: string(),
      dates: string(),
      location: string(),
      emi_available: flag(true),
      duration: string(),
      mode: string(),
      fee: string(),
      eligible: longText(),
      eligible_short: text(),
      who_can_apply: text(),
      card_image: string(1000),
      cover_image: string(1000),
      curriculum_topics: longText(),
    });
    await createTable(queryInterface, 'blogs', {
      title: string(255, true),
      category: string(255, true),
      content: longText(true),
      description: text(),
      slug: { ...string(191, true), unique: true },
      published_date: { type: DataTypes.DATE(3), allowNull: false, defaultValue: DataTypes.NOW },
      author: string(),
      locale: string(10),
      faqs: longText(),
      keywords: text(),
      views: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      image: string(1000, true),
    });
    await createTable(queryInterface, 'hero_slides', {
      tagline: string(),
      title: string(255, true),
      subtitle: text(),
      image: string(1000, true),
      is_active: flag(true),
      sort_order: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    });
    await createTable(queryInterface, 'testimonials', {
      name: string(),
      content: text(),
      image: string(1000),
      video_url: string(1000),
      type: { ...string(10, true), defaultValue: 'image' },
      is_verified: flag(true),
    });
    await createTable(queryInterface, 'alumni_videos', {
      video_url: string(1000, true),
      is_verified: flag(true),
    });
    await createTable(queryInterface, 'certificates', {
      name: string(255, true),
      date: string(100, true),
      certificate_number: { ...string(100, true), unique: true },
      image: string(1000, true),
      is_verified: flag(true),
    });
    await queryInterface.addIndex('certificates', ['name']);
    await createTable(queryInterface, 'conference_data', { data: longText(true) });
    // Text, lists and pictures of the website's pages, one row per page section
    await createTable(queryInterface, 'settings', {
      key: { ...string(191, true), unique: true },
      value: longText(true),
    });
  },
  async down(queryInterface) {
    for (const table of ['settings', 'conference_data', 'certificates', 'alumni_videos', 'testimonials', 'hero_slides', 'blogs', 'courses']) {
      await queryInterface.dropTable(table);
    }
  },
};
