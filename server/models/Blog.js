const jsonColumn = require('../utils/jsonColumn');

module.exports = (define, T) =>
  define('Blog', {
    title: { type: T.STRING, allowNull: false },
    category: { type: T.STRING, allowNull: false },
    content: jsonColumn('content', { allowNull: false }),
    description: T.TEXT,
    slug: { type: T.STRING(191), allowNull: false },
    publishedDate: { type: T.DATE, defaultValue: T.NOW },
    author: T.STRING,
    locale: { type: T.STRING(10), defaultValue: 'en' },
    faqs: jsonColumn('faqs'),
    keywords: T.TEXT,
    views: { type: T.INTEGER, defaultValue: 0 },
    image: { type: T.STRING(1000), allowNull: false },
  }, 'blogs');
