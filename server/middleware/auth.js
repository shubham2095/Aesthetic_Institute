const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { User } = require('../models');
const ApiError = require('../utils/ApiError');
const { publicUser } = require('../services/auth.service');
const { COOKIE_NAME } = require('../utils/sessionCookie');

/** Requires a valid session cookie. Only rows in `users` get through; there is no public sign-up. */
const authenticate = async (req, res, next) => {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) throw ApiError.unauthorized();

  let payload;
  try {
    payload = jwt.verify(token, env.jwt.secret, { algorithms: ['HS256'] });
  } catch {
    throw ApiError.unauthorized('Your session has expired, please log in again');
  }

  const user = await User.findByPk(payload.sub);
  if (!user) throw ApiError.unauthorized();
  const changedAt = user.passwordChangedAt ? Math.floor(user.passwordChangedAt.getTime() / 1000) : 0;
  if (payload.iat < changedAt) throw ApiError.unauthorized('Your password was changed, please log in again');

  req.user = publicUser(user);
  next();
};

module.exports = { authenticate };
