module.exports = (define, T) =>
  define('Inquiry', {
    fullName: { type: T.STRING, allowNull: false },
    email: { type: T.STRING, allowNull: false },
    phone: { type: T.STRING(20), allowNull: false },
    courseId: T.CHAR(24),
    customCourseInterest: T.STRING,
    message: { type: T.TEXT, allowNull: false },
    isRead: { type: T.BOOLEAN, defaultValue: false },
  }, 'inquiries');
