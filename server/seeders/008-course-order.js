// For databases filled before the course order was corrected: gives the courses the dates that put them
// in the same order as the old website
const { utc } = require('../utils/seedHelpers');

module.exports = {
  async up({ sequelize, models }) {
    for (const course of require('./data/courses.json')) {
      if (!(await models.Course.findOne({ where: { slug: course.slug } }))) continue;
      await sequelize.query('UPDATE courses SET created_at = ? WHERE slug = ?', { replacements: [utc(course.createdAt), course.slug] });
    }
  },
};
