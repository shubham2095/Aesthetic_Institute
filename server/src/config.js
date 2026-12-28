import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const env = process.env;
const serverDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const config = {
  port: Number(env.PORT) || 5000,
  isProduction: env.NODE_ENV === 'production',
  db: {
    host: env.DB_HOST || '127.0.0.1',
    port: Number(env.DB_PORT) || 3306,
    user: env.DB_USER || 'root',
    password: env.DB_PASSWORD || '',
    database: env.DB_NAME || 'aesthetic_institute',
  },
  jwtSecret: env.JWT_SECRET,
  siteUrl: (env.SITE_URL || 'http://localhost:5173').replace(/\/$/, ''),
  // Only needed when the site or admin is served from another address
  corsOrigins: (env.CORS_ORIGINS || '').split(',').map((o) => o.trim()).filter(Boolean),
  cloudinary: env.CLOUDINARY_CLOUD_NAME
    ? { cloud_name: env.CLOUDINARY_CLOUD_NAME, api_key: env.CLOUDINARY_API_KEY, api_secret: env.CLOUDINARY_API_SECRET }
    : null,
  payments: {
    enabled: env.PAYMENTS_ENABLED === 'true',
    // The only totals the server will accept, so the browser cannot choose a price
    amounts: (env.PAYMENT_ALLOWED_AMOUNTS || '').split(',').map(Number).filter(Boolean),
    merchantId: env.ICICI_MERCHANT_ID,
    aggregatorId: env.ICICI_AGGREGATOR_ID,
    secretKey: env.ICICI_SECRET_KEY,
    initiateUrl: env.ICICI_INITIATE_URL,
    returnUrl: env.ICICI_RETURN_URL,
  },
  paths: {
    uploads: path.join(serverDir, 'public/uploads'),
    client: path.resolve(serverDir, '../client/dist'),
    admin: path.resolve(serverDir, '../admin/dist'),
  },
};

if (!config.jwtSecret || config.jwtSecret.length < 32) {
  throw new Error('Set JWT_SECRET (at least 32 characters) in server/.env');
}
