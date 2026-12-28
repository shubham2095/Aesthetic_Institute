const { z, text, required, email, phone } = require('./fields');

const inquiry = z.object({
  fullName: required(),
  email,
  phone,
  courseInterest: text().optional(),
  message: required(5000),
});

const facconInquiry = z.object({
  name: required(),
  email,
  phone,
  title: required(),
  category: z.enum(['Doctor', 'Medical Student', 'Industry Professional']),
});

const enrollment = z.object({
  fullName: required(),
  email,
  phone,
  qualification: required(),
  city: required(),
  address: required(1000),
});

module.exports = { inquiry, facconInquiry, enrollment };
