// robots.txt, sitemap.xml, llms.txt and the HTML of the website and admin panel
const fs = require('fs/promises');
const seo = require('../services/seo.service');

const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const MOVED = { '/cart': '/courses', '/checkout': '/courses', '/mastership-2026': '/courses' };
const LINKS = [['/', 'Home'], ['/about', 'About'], ['/courses', 'Courses'], ['/blogs', 'Blogs'], ['/team', 'Team'], ['/contact', 'Contact']];

const robots = (req, res) => {
  res.type('text/plain').send(`User-agent: *\nDisallow: /admin\nDisallow: /api/admin\nDisallow: /api/auth\n\nSitemap: ${seo.base()}/sitemap.xml\n`);
};

const sitemap = async (req, res) => {
  const urls = (await seo.sitemapEntries())
    .map((e) => `  <url><loc>${escape(e.url)}</loc>${e.updated ? `<lastmod>${e.updated.toISOString().slice(0, 10)}</lastmod>` : ''}</url>`)
    .join('\n');
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
};

const llms = async (req, res) => {
  res.type('text/plain').send(await seo.llmsText());
};

// The page's words for crawlers that do not run JavaScript (most AI assistants). The website replaces them as soon
// as it loads, so they are kept out of sight unless JavaScript is off.
const TEXT_STYLE = '<style>.page-text{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}</style><noscript><style>.page-text{all:revert}</style></noscript>';

const link = ([href, name]) => `<li><a href="${escape(href)}">${escape(name)}</a></li>`;

const textHtml = async (page) => {
  if (!page.text) return `<h1>${escape(page.title)}</h1><nav><ul>${LINKS.map(link).join('')}</ul></nav>`;
  const { heading, sections, contact } = await page.text();
  const body = sections
    .filter((section) => section.lines?.length || section.links?.length)
    .map((section) => [
      section.title ? `<h2>${escape(section.title)}</h2>` : '',
      ...(section.lines ?? []).map((line) => `<p>${escape(line)}</p>`),
      section.links ? `<ul>${section.links.map(link).join('')}</ul>` : '',
    ].join(''));
  return [
    `<h1>${escape(heading)}</h1><p>${escape(page.description)}</p>`,
    ...body,
    `<h2>Contact</h2>${contact.map((line) => `<p>${escape(line)}</p>`).join('')}`,
    `<nav><ul>${LINKS.map(link).join('')}</ul></nav>`,
  ].join('');
};

const headHtml = (page) =>
  [
    `<title>${escape(page.title)}</title>`,
    ...page.tags.map(([tag, attributes]) => `<${tag} data-seo ${Object.entries(attributes).map(([k, v]) => `${k}="${escape(v)}"`).join(' ')} />`),
    // "<" is written as \u003c so that no text can close the script tag
    ...page.data.map((item) => `<script data-seo type="application/ld+json">${JSON.stringify(item).replace(/</g, '\\u003c')}</script>`),
    // The website asks for this first; starting it now saves a round trip
    '<link rel="preload" href="/api/public/bootstrap" as="fetch" crossorigin="anonymous" />',
  ].join('\n    ');

/** Sends index.html with the tags of the requested page filled in. */
const renderPage = (indexFile) => async (req, res) => {
  res.set('Cache-Control', 'no-cache');
  const template = await fs.readFile(indexFile, 'utf8');

  if (/^\/admin(\/|$)/.test(req.path)) {
    res.set('X-Robots-Tag', 'noindex, nofollow');
    return res.send(template.replace(/<title>.*?<\/title>/, () => '<title>Admin | Aesthetic Institute of India</title>'));
  }

  const query = req.originalUrl.slice(req.path.length);
  if (req.path.length > 1 && req.path.endsWith('/')) return res.redirect(301, `/${req.path.replace(/^\/+|\/+$/g, '')}${query}`);
  if (Object.hasOwn(MOVED, req.path)) return res.redirect(301, MOVED[req.path]);

  const page = await seo.forPath(req.path);
  const text = await textHtml(page);
  res.status(page.status).send(
    template
      .replace(/<title>.*?<\/title>/, () => `${headHtml(page)}\n    ${TEXT_STYLE}`)
      .replace('<div id="root"></div>', () => `<div id="root"><div class="page-text">${text}</div></div>`),
  );
};

module.exports = { robots, sitemap, llms, renderPage };
