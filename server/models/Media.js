module.exports = (define, T) =>
  define('Media', {
    path: { type: T.STRING(191), allowNull: false, unique: true },
    mime: { type: T.STRING(100), allowNull: false },
    size: { type: T.INTEGER.UNSIGNED, allowNull: false },
    checksum: { type: T.STRING(40), allowNull: false },
  }, 'media');
