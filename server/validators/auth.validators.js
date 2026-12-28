const { z, email } = require('./fields');

const login = z.object({ email, password: z.string().min(1).max(200) });

module.exports = { login };
