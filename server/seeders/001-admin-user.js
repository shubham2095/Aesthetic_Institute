const env = require('../config/env');

// First login, taken from ADMIN_EMAIL / ADMIN_PASSWORD. Skipped when they are not set: use `npm run admin:create`.
module.exports = {
  async up({ models }) {
    const { email, password, name } = env.admin;
    if (!email || password.length < 10 || /^change-me/i.test(password)) return;
    if (await models.User.findOne({ where: { email } })) return;
    await require('../services/auth.service').saveAdmin({ email, name, password });
  },
};
