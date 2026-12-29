const path = require('path');

const rootDir = path.resolve(__dirname, '..', '..');
require('dotenv').config({ path: path.join(rootDir, '.env'), quiet: true });

const nodeEnv = process.env.NODE_ENV || 'development';
const isProd = nodeEnv === 'production';
const toBool = (value, fallback = false) =>
  value === undefined || value === '' ? fallback : String(value).toLowerCase() === 'true';

const env = {
  rootDir,
  nodeEnv,
  isProd,
  port: Number(process.env.PORT) || 5000,
  clientUrl: (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/+$/, ''),
  runMigrations: toBool(process.env.RUN_MIGRATIONS),
  runSeeds: toBool(process.env.RUN_SEEDS),
  cookieSecure: toBool(process.env.COOKIE_SECURE, isProd),
  db: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT) || 3306,
    name: process.env.DB_NAME || 'aesthetic_institute',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
  },
  jwt: {
    secret: process.env.JWT_SECRET || '',
    expiresIn: process.env.JWT_EXPIRES_IN || '12h',
  },
  mail: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 465,
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.MAIL_FROM || '',
    to: process.env.MAIL_TO || '',
  },
  admin: {
    name: process.env.ADMIN_NAME || 'Admin',
    email: (process.env.ADMIN_EMAIL || '').trim().toLowerCase(),
    password: process.env.ADMIN_PASSWORD || '',
  },
};

env.assertServerConfig = () => {
  if (env.jwt.secret.length < 32 || (env.isProd && /^change-me/i.test(env.jwt.secret))) {
    throw new Error('Set JWT_SECRET in .env to a random string of at least 32 characters');
  }
};

module.exports = env;
