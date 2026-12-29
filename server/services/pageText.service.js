// The words of each page as plain text. Search and AI crawlers that do not run JavaScript read the page from this,
// and /llms.txt is built from it.
const { Op } = require('sequelize');
const { Blog, Course, Setting } = require('../models');

// Text written in the admin's editor keeps characters like & as codes
const ENTITIES = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—', hellip: '…' };
const decode = (text) =>
  text.replace(/&(#\d{1,6}|[a-z]+);/gi, (all, code) => (code[0] === '#' ? String.fromCodePoint(Number(code.slice(1))) : ENTITIES[code] ?? all));
const plain = (html) => decode(String(html ?? '').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

// Fields that hold addresses, styling or hidden labels, not words a visitor reads
const SKIP = /^(_?id|slug|layout|type)$|alt$|href|src|url|image|logo|icon|class|color|seo|placeholder|^https?_/i;

/** Every readable piece of text inside a stored value, in order and without repeats. */
const collect = (value, min = 3) => {
  const found = new Set();
  const walk = (item, key = '') => {
    if (SKIP.test(key)) return;
    if (typeof item === 'string') {
      const text = plain(item);
      if (text.length >= min && /\p{L}/u.test(text) && !/^(https?:|mailto:|tel:|\/|#)/.test(text)) found.add(text);
    } else if (item && typeof item === 'object') {
      Object.entries(item).forEach(([name, child]) => walk(child, Array.isArray(item) ? key : name));
    }
  };
  walk(value);
  return [...found];
};

const course = (row) => [
  {
    title: 'Course details',
    lines: [
      ['Duration', row.duration],
      ['Mode', row.mode],
      ['Location', row.location],
      ['Who can apply', row.whoCanApply || row.eligibleShort],
    ].filter(([, value]) => value).map(([label, value]) => `${label}: ${plain(value)}`),
  },
  {
    title: 'Curriculum',
    lines: (row.curriculumTopics ?? []).map((topic) => [topic.title, (topic.subTopics ?? []).join(', ')].filter(Boolean).map(plain).join(': ')),
  },
];

const blog = (row) => [
  { lines: String(row.content).split(/<\/(?:p|h[1-6]|li|blockquote|div)>/i).map(plain).filter(Boolean) },
  {
    title: 'Questions and answers',
    lines: (Array.isArray(row.faqs) ? row.faqs : []).map((faq) => [faq.question ?? faq.q, faq.answer ?? faq.a].map(plain).join(' ')).filter((line) => line.trim()),
  },
];

const programme = (item) => [{ lines: collect(item) }];
const conference = (data) => [{ lines: collect(data) }];

// Which website content sections make up each of the other pages
const SECTIONS = {
  '/': ['home/', 'shared/WhyChooseUs'],
  '/about': ['about/'],
  '/contact': ['contact/'],
  '/careers': ['pages/Careers'],
  '/team': ['data/team'],
  '/privacy-policy': ['pages/PrivacyPolicy'],
  '/terms-conditions': ['pages/TermsConditions'],
  '/refund-policy': ['pages/RefundPolicy'],
};

const courseLinks = async (programmes) => {
  const courses = await Course.findAll({ attributes: ['title', 'slug'] });
  return [
    ...programmes.filter((item) => item.slug).map((item) => [item.slug, item.title]),
    ...courses.map((row) => [`/courses/${row.slug}`, row.title]),
  ];
};

const other = async (path, programmes) => {
  if (path === '/blogs') {
    const blogs = await Blog.findAll({ attributes: ['title', 'slug'] });
    return [{ title: 'Articles', links: blogs.map((row) => [`/blogs/${row.slug}`, row.title]) }];
  }
  const sections = [];
  const prefixes = SECTIONS[path];
  if (prefixes) {
    const rows = await Setting.findAll({ where: { [Op.or]: prefixes.map((prefix) => ({ key: { [Op.startsWith]: prefix } })) } });
    // Short strings on ordinary pages are mostly button labels
    const min = path === '/team' ? 3 : 25;
    sections.push({ lines: [...new Set(rows.flatMap((row) => collect(row.value, min)))] });
  }
  if (path === '/' || path === '/courses' || path === '/courses-details') {
    sections.push({ title: 'Courses and programmes', links: await courseLinks(programmes) });
  }
  return sections;
};

/** A summary of the whole site in the /llms.txt format that AI assistants read. */
const llms = async ({ org, pages, programmes, base }) => {
  const [courses, blogs] = await Promise.all([Course.findAll(), Blog.findAll()]);
  const home = pages.find((page) => page.path === '/');
  const short = (text) => plain(text).slice(0, 220).replace(/\s+\S*$/, '');
  const link = (title, path, note) => `- [${plain(title)}](${base}${encodeURI(path)})${note ? `: ${note}` : ''}`;
  const address = [org.street, org.city, org.postalCode].filter(Boolean).join(', ');
  return [
    `# ${org.name}`,
    '',
    `> ${home?.description ?? ''}`,
    '',
    '## Contact',
    ...[address && `- Address: ${address}, India`, org.phone && `- Phone: ${org.phone}`, org.email && `- Email: ${org.email}`].filter(Boolean),
    ...(org.socialLinks ?? []).map((url) => `- ${url}`),
    '',
    '## Programmes',
    ...programmes.filter((item) => item.slug).map((item) => link(item.title, item.slug, [item.duration, short(item.heroIntro)].filter(Boolean).join('. '))),
    '',
    '## Courses',
    ...courses.map((row) =>
      link(row.title, `/courses/${row.slug}`, [row.duration, row.mode, row.eligibleShort && `for ${row.eligibleShort}`].filter(Boolean).map(plain).join('; '))),
    '',
    '## Articles',
    ...blogs.map((row) => link(row.title, `/blogs/${row.slug}`, short(row.description || row.content))),
    '',
    '## Pages',
    ...pages.map((page) => link(page.title.split(' | ')[0], page.path, page.description)),
    '',
  ].join('\n');
};

module.exports = { course, blog, programme, conference, other, llms };
