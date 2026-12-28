module.exports = (define, T) =>
  define('Enrollment', {
    fullName: { type: T.STRING, allowNull: false },
    email: { type: T.STRING, allowNull: false },
    phone: { type: T.STRING(20), allowNull: false },
    qualification: { type: T.STRING, allowNull: false },
    city: { type: T.STRING, allowNull: false },
    address: { type: T.TEXT, allowNull: false },
    status: { type: T.STRING(20), defaultValue: 'pending' },
  }, 'enrollments');
