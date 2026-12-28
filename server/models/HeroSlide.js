module.exports = (define, T) =>
  define('HeroSlide', {
    tagline: T.STRING,
    title: { type: T.STRING, allowNull: false },
    subtitle: T.TEXT,
    image: { type: T.STRING(1000), allowNull: false },
    isActive: { type: T.BOOLEAN, defaultValue: true },
    order: { type: T.INTEGER, defaultValue: 0, field: 'sort_order' },
  }, 'hero_slides');
