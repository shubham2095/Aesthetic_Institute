const fs = require('fs');
const path = require('path');
const env = require('./config/env');

try {
  env.assertServerConfig();
} catch (error) {
  console.error(`[server] ${error.message}`);
  process.exit(1);
}

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const { sequelize } = require('./models');
const routes = require('./routes');
const media = require('./controllers/media.controller');
const pages = require('./controllers/page.controller');
const { clearAll } = require('./utils/cache');
const { apiLimiter } = require('./middleware/rateLimit');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const { runMigrations, runSeeders } = require('./utils/migrator');

const app = express();
if (env.isProd) app.set('trust proxy', 1);

app.use(
  helmet({
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    contentSecurityPolicy: {
      directives: {
        scriptSrc: ["'self'", 'https://www.instagram.com'],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'data:', 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
        mediaSrc: ["'self'", 'blob:', 'https:'],
        // Only the sites whose videos and maps the pages can embed
        frameSrc: ["'self'", 'https://www.instagram.com', 'https://www.youtube.com', 'https://www.youtube-nocookie.com', 'https://www.google.com'],
        connectSrc: ["'self'"],
        upgradeInsecureRequests: env.isProd ? [] : null,
      },
    },
  }),
);
// The website never needs these devices
app.use((req, res, next) => { res.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()'); next(); });
app.use(compression());
if (!env.isProd) app.use(cors({ origin: env.clientUrl, credentials: true }));
// Visitors only send short forms; blog posts written in the admin can be long
app.use('/api/public', express.json({ limit: '20kb' }));
app.use(express.json({ limit: '2mb' }));
// A change made in the admin shows on the website straight away
app.use('/api/admin', (req, res, next) => {
  if (req.method !== 'GET') res.on('finish', clearAll);
  next();
});
// Leads and login details must not stay in a browser or proxy cache
app.use(['/api/admin', '/api/auth'], (req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
app.use(cookieParser());

app.use('/uploads', media.serve, notFound);
app.use('/api', (req, res, next) => { res.set('X-Robots-Tag', 'noindex'); next(); }, apiLimiter, routes, notFound);

app.get('/robots.txt', pages.robots);
app.get('/sitemap.xml', pages.sitemap);
app.get('/llms.txt', pages.llms);

// The built website and admin panel (one React app)
const distDir = path.join(env.rootDir, 'client', 'dist');
if (fs.existsSync(distDir)) {
  // Built files have the content's fingerprint in their name, so they can be kept for a year
  app.use('/assets', express.static(path.join(distDir, 'assets'), { maxAge: '1y', immutable: true }), notFound);
  app.use(express.static(distDir, { index: false, maxAge: '1h' }));
  const renderPage = pages.renderPage(path.join(distDir, 'index.html'));
  app.get(/.*/, (req, res, next) => {
    // Missing files are a 404, not a page
    if (path.extname(req.path)) return next();
    return renderPage(req, res);
  });
}

app.use(errorHandler);

const start = async () => {
  if (env.isProd && /localhost|127\.0\.0\.1/.test(env.clientUrl)) {
    console.warn('[server] CLIENT_URL is a local address: search engines would be sent to it. Set it to the real domain.');
  }
  // Listen first: Hostinger expects listen() within a few seconds of boot
  const server = app.listen(env.port, (error) => {
    if (error) throw error;
    console.log(`[server] ${env.nodeEnv} server listening on http://localhost:${env.port}`);
  });
  const shutdown = () => server.close(async () => { await sequelize.close(); process.exit(0); });
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);

  await sequelize.authenticate();
  if (env.runMigrations) await runMigrations();
  if (env.runSeeds) await runSeeders();
  console.log('[server] database ready');
};

start().catch((error) => {
  console.error(`[server] failed to start: ${error.message}`);
  process.exit(1);
});
