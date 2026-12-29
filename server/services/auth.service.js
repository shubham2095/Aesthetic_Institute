const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { User } = require('../models');
const ApiError = require('../utils/ApiError');

const publicUser = (user) => ({ _id: user.id, name: user.name, email: user.email });

// Compared against when the email is unknown, so both cases take the same time and do not reveal which emails exist
const NO_USER_HASH = bcrypt.hashSync('no such user', 12);

const login = async (email, password) => {
  const user = await User.findOne({ where: { email } });
  const matches = await bcrypt.compare(password, user?.passwordHash || NO_USER_HASH);
  if (!user || !matches) throw ApiError.unauthorized('Wrong email or password');
  const token = jwt.sign({ sub: user.id }, env.jwt.secret, { expiresIn: env.jwt.expiresIn });
  return { token, user: publicUser(user) };
};

/** Adds an admin, or sets a new password for an existing one (which signs out older sessions). */
const saveAdmin = async ({ email, name, password }) => {
  if (password.length < 10) throw ApiError.badRequest('Password must be at least 10 characters.');
  const passwordHash = await bcrypt.hash(password, 12);
  const address = email.trim().toLowerCase();
  const existing = await User.findOne({ where: { email: address } });
  if (existing) {
    await existing.update({ passwordHash, passwordChangedAt: new Date() });
    return false;
  }
  await User.create({ email: address, name, passwordHash });
  return true;
};

module.exports = { login, saveAdmin, publicUser };
