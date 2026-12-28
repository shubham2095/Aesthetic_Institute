module.exports = (define, T) =>
  define('AlumniVideo', {
    videoUrl: { type: T.STRING(1000), allowNull: false },
    isVerified: { type: T.BOOLEAN, defaultValue: true },
  }, 'alumni_videos');
