const { rateLimit } = require('express-rate-limit');

const limiter = (limit, message, options) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { success: false, message },
    ...options,
  });

module.exports = {
  apiLimiter: limiter(1000, 'Too many requests. Please try again in a few minutes.'),
  formLimiter: limiter(20, 'Too many requests. Please try again in a few minutes.'),
  loginLimiter: limiter(10, 'Too many login attempts. Please try again later.', { skipSuccessfulRequests: true }),
  verifyLimiter: limiter(30, 'Too many attempts. Please try again later.'),
};
