module.exports = (define, T) =>
  define('User', {
    name: { type: T.STRING(150), allowNull: false },
    email: { type: T.STRING(191), allowNull: false, unique: true },
    passwordHash: { type: T.STRING(100), allowNull: false },
    passwordChangedAt: T.DATE,
  }, 'users');
