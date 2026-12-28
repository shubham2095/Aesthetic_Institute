module.exports = (define, T) =>
  define('Certificate', {
    name: { type: T.STRING, allowNull: false },
    date: { type: T.STRING(100), allowNull: false },
    certificateNumber: { type: T.STRING(100), allowNull: false },
    image: { type: T.STRING(1000), allowNull: false },
    isVerified: { type: T.BOOLEAN, defaultValue: true },
  }, 'certificates');
