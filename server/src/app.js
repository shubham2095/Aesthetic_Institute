import compression from 'compression';
import cors from 'cors';
import express from 'express';
import { existsSync } from 'node:fs';
import path from 'node:path';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './config.js';
import { errorHandler } from './middleware/error.js';
import admin from './routes/admin.js';
import auth from './routes/auth.js';
import blogs from './routes/blogs.js';
import certificates from './routes/certificates.js';
import conference from './routes/conference.js';
import { alumni, hero, testimonials } from './routes/content.js';
import courses from './routes/courses.js';
import { enrollments, facconInquiries, inquiries } from './routes/forms.js';
import payments, { checkout } from './routes/payments.js';
import upload from './routes/upload.js';

export const app = express();

app.set('trust proxy', 1);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    contentSecurityPolicy: {
      directives: {
        scriptSrc: ["'self'", 'https://www.instagram.com'],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'data:', 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
        mediaSrc: ["'self'", 'blob:', 'https:'],
        frameSrc: ["'self'", 'https:'],
        connectSrc: ["'self'", 'https:'],
        upgradeInsecureRequests: config.isProduction ? [] : null,
      },
    },
  }),
);
app.use(compression());
if (config.corsOrigins.length) app.use('/api', cors({ origin: config.corsOrigins }));
if (!config.isProduction) app.use(morgan('dev'));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

app.get(['/status', '/api/status'], (req, res) => res.json({ success: true, message: 'Server is running' }));

const api = {
  admin, auth, blogs, certificates, courses, enrollments, hero, testimonials, alumni, inquiries, upload,
  'conference-data': conference,
  'faccon-inquiries': facconInquiries,
  payment: payments,
  user: checkout,
};
for (const [name, router] of Object.entries(api)) app.use(`/api/${name}`, router);
app.use('/api', (req, res) => res.status(404).json({ success: false, message: 'Not found' }));

app.use('/uploads', express.static(config.paths.uploads, { maxAge: '7d' }));

// Built front ends: admin at /admin, public site everywhere else
const spa = (mount, folder) => {
  if (!existsSync(folder)) return;
  app.use(mount, express.static(folder, { maxAge: '1h' }));
  app.use(mount, (req, res, next) => {
    // Missing files should be a 404, not the home page
    if (req.method !== 'GET' || path.extname(req.path)) return next();
    res.sendFile(path.join(folder, 'index.html'));
  });
};
spa('/admin', config.paths.admin);
spa('/', config.paths.client);

app.use(errorHandler);
