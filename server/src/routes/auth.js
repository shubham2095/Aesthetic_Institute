import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { HttpError, validate } from '../lib/errors.js';
import * as schemas from '../lib/schemas.js';
import { protect, signToken } from '../middleware/auth.js';
import { loginLimit } from '../middleware/limits.js';
import { Admin } from '../models.js';

const router = Router();

router.post('/login', loginLimit, async (req, res) => {
  const { email, password } = validate(schemas.login, req.body);
  const admin = await Admin.findOne({ email });
  if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
    throw new HttpError(401, 'Wrong email or password');
  }
  res.json({ success: true, token: signToken(admin), data: { _id: admin._id, name: admin.name, email: admin.email } });
});

router.get('/me', protect, (req, res) => res.json({ success: true, data: req.admin }));

export default router;
