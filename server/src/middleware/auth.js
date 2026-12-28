import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { HttpError } from '../lib/errors.js';
import { Admin } from '../models.js';

export const signToken = (admin) => jwt.sign({ sub: admin._id }, config.jwtSecret, { expiresIn: '12h' });

// Only accounts in the admins table get through; there is no public sign-up
export const protect = async (req, res, next) => {
  const token = req.headers.authorization?.match(/^Bearer (.+)$/)?.[1];
  if (!token) throw new HttpError(401, 'Please log in');

  let payload;
  try {
    payload = jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] });
  } catch {
    throw new HttpError(401, 'Your session has expired, please log in again');
  }

  const admin = await Admin.findById(payload.sub);
  if (!admin) throw new HttpError(401, 'Please log in');
  req.admin = { _id: admin._id, name: admin.name, email: admin.email };
  next();
};
