const authService = require('../services/auth.service');
const { ok } = require('../utils/respond');
const { setSessionCookie, clearSessionCookie } = require('../utils/sessionCookie');

const login = async (req, res) => {
  const { token, user } = await authService.login(req.valid.email, req.valid.password);
  setSessionCookie(res, token);
  ok(res, user);
};

const logout = (req, res) => {
  clearSessionCookie(res);
  res.json({ success: true });
};

const me = (req, res) => ok(res, req.user);

module.exports = { login, logout, me };
