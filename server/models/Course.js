const jsonColumn = require('../utils/jsonColumn');

module.exports = (define, T) =>
  define('Course', {
    title: { type: T.STRING, allowNull: false },
    course_name: { type: T.STRING, field: 'course_name' },
    slug: T.STRING(191),
    subTitle: T.STRING,
    parentCourse: T.STRING,
    isParentCourse: { type: T.BOOLEAN, defaultValue: false },
    isMfaCourse: { type: T.BOOLEAN, defaultValue: false },
    badge: T.STRING,
    certificateBadge: T.STRING,
    dates: T.STRING,
    location: T.STRING,
    emiAvailable: { type: T.BOOLEAN, defaultValue: true },
    duration: T.STRING,
    mode: T.STRING,
    fee: T.STRING,
    eligible: jsonColumn('eligible'),
    eligibleShort: T.TEXT,
    whoCanApply: T.TEXT,
    cardImage: T.STRING(1000),
    coverImage: T.STRING(1000),
    curriculumTopics: jsonColumn('curriculumTopics'),
  }, 'courses');
