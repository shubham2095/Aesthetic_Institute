import { rateLimit } from 'express-rate-limit';

const limiter = (limit, message) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { success: false, message },
  });

export const formLimit = limiter(20, 'Too many requests. Please try again in a few minutes.');
export const loginLimit = limiter(10, 'Too many login attempts. Please try again later.');
export const verifyLimit = limiter(30, 'Too many attempts. Please try again later.');
