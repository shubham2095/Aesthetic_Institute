module.exports = (define, T) =>
  define('FacconInquiry', {
    name: { type: T.STRING, allowNull: false },
    email: { type: T.STRING, allowNull: false },
    phone: { type: T.STRING(20), allowNull: false },
    title: { type: T.STRING, allowNull: false },
    category: { type: T.STRING(50), allowNull: false },
    status: { type: T.STRING(20), defaultValue: 'pending' },
  }, 'faccon_inquiries');
