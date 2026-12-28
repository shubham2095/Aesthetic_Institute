module.exports = (define, T) =>
  define('Testimonial', {
    name: T.STRING,
    content: T.TEXT,
    image: T.STRING(1000),
    videoUrl: T.STRING(1000),
    type: { type: T.STRING(10), defaultValue: 'image' },
    isVerified: { type: T.BOOLEAN, defaultValue: true },
  }, 'testimonials');
