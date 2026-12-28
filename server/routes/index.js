const router = require('express').Router();
const { sequelize } = require('../models');

router.get('/health', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({ status: 'ok', database: 'up' });
  } catch {
    res.status(503).json({ status: 'degraded', database: 'down' });
  }
});

router.use('/auth', require('./auth.routes'));
router.use('/public', require('./public.routes'));
// Staff only: every route below needs a signed-in admin
router.use('/admin', require('./admin.routes'));

module.exports = router;
