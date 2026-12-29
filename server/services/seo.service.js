// Title, description, share tags and structured data for every public page.
// The server writes them into the HTML, and the website asks for them again when the visitor moves between pages.
const env = require('../config/env');
const { Blog, Conference, Course, Setting } = require('../models');
const pageText = require('./pageText.service');

const base = () => env.clientUrl.replace(/\/+$/, '');
const absolute = (url) => (/^https?:\/\//.test(url) ? url : `${base()}${encodeURI(url)}`);

const plain = (html) => String(html ?? '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const clip = (text, max = 160) => {
  const clean = plain(text);
  return clean.length <= max ? clean : `${clean.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[,;:.]$/, '')}…`;
};

// "PG DIPLOMA IN FACIAL AESTHETICS" reads badly in search results
const readable = (text) =>
  text !== text.toUpperCase()
    ? text
    : text.toLowerCase().replace(/[a-z]+/g, (word, at) => {
        if (['pg', 'mfa', 'pmu', 'aii', 'faccon'].includes(word)) return word.toUpperCase();
        if (at > 0 && ['in', 'of', 'and', 'the', 'for'].includes(word)) return word;
        return word[0].toUpperCase() + word.slice(1);
      });
const branded = (title, name) => [`${title} | ${name}`, `${title} | AII Delhi`, `${title} | AII`].find((t) => t.length <= 60) ?? title;

const settings = async () => {
  const rows = await Setting.findAll({ where: { key: ['seo/organisation', 'seo/pages', 'data/programmes'] } });
  const values = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return {
    org: values['seo/organisation'] ?? { name: 'Aesthetic Institute of India', socialLinks: [] },
    pages: values['seo/pages']?.pages ?? [],
    programmes: values['data/programmes']?.PROGRAMMES ?? [],
  };
};

const organisation = (org) => ({
  '@type': 'EducationalOrganization',
  '@id': `${base()}/#organisation`,
  name: org.name,
  url: base(),
  ...(org.logo && { logo: absolute(org.logo) }),
  ...(org.phone && { telephone: org.phone }),
  ...(org.email && { email: org.email }),
  ...(org.street && {
    address: { '@type': 'PostalAddress', streetAddress: org.street, addressLocality: org.city, postalCode: org.postalCode, addressCountry: org.country },
  }),
  ...(org.socialLinks?.length && { sameAs: org.socialLinks }),
});

const provider = (org) => ({ '@type': 'EducationalOrganization', name: org.name, sameAs: base() });

const faqPage = (faqs) => {
  const entries = (Array.isArray(faqs) ? faqs : [])
    .map((faq) => [plain(faq.question ?? faq.q), plain(faq.answer ?? faq.a)])
    .filter(([question, answer]) => question && answer);
  return entries.length
    ? [{ '@type': 'FAQPage', mainEntity: entries.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }]
    : [];
};

const coursePage = async (slug, { org }) => {
  const course = await Course.findOne({ where: { slug } });
  if (!course) return null;
  const name = readable(course.title);
  const topics = (course.curriculumTopics ?? []).map((topic) => topic.title).filter(Boolean);
  const eligible = course.eligibleShort || course.whoCanApply;
  const description = clip(
    [
      `${name} at ${org.name}, Delhi.`,
      course.duration && `Duration: ${course.duration}.`,
      eligible && `For ${eligible}.`,
      topics.length && `Covers ${topics.slice(0, 5).join(', ')}.`,
    ].filter(Boolean).join(' '),
  );
  const image = course.coverImage || course.cardImage;
  return {
    title: branded(name, org.name),
    description,
    image,
    crumbs: [['Courses', '/courses'], [name]],
    heading: name,
    sections: pageText.course(course),
    data: [{ '@type': 'Course', name, description, url: `${base()}/courses/${slug}`, provider: provider(org), ...(image && { image: absolute(image) }) }],
  };
};

const blogPage = async (slug, { org }) => {
  const blog = await Blog.findOne({ where: { slug } });
  if (!blog) return null;
  const description = clip(blog.description || blog.content);
  return {
    title: branded(blog.title, org.name),
    description,
    image: blog.image,
    type: 'article',
    crumbs: [['Blogs', '/blogs'], [blog.title]],
    heading: blog.title,
    sections: pageText.blog(blog),
    data: [
      {
        '@type': 'BlogPosting',
        headline: blog.title.slice(0, 110),
        description,
        image: absolute(blog.image),
        datePublished: (blog.publishedDate || blog.createdAt).toISOString(),
        dateModified: blog.updatedAt.toISOString(),
        author: { '@type': blog.author ? 'Person' : 'Organization', name: blog.author || org.name },
        publisher: { '@id': `${base()}/#organisation` },
        mainEntityOfPage: `${base()}/blogs/${slug}`,
      },
      ...faqPage(blog.faqs),
    ],
  };
};

const conferencePage = async ({ org }) => {
  const data = (await Conference.findOne({ order: [['createdAt', 'DESC']] }))?.data ?? {};
  const info = data.conference ?? {};
  const name = (data.hero?.edition || `${info.short_name || 'FACCON'} 2027`).replace(/2026/g, '2027');
  const description = clip(info.description || `${name}, the aesthetic medicine conference hosted by ${org.name}.`);
  const event = data.event_2027 ?? data.event_2026;
  const dates = event?.dates ?? [];
  // Search engines must not be told about an event that is already over
  const upcoming = dates.length && new Date(dates.at(-1)) >= new Date(new Date().toDateString());
  const image = data.og_image_path || undefined;
  return {
    title: [name, info.hosted_by].filter(Boolean).join(' | '),
    description,
    image,
    canonical: '/faccon27',
    ownTab: true,
    sections: pageText.conference(data),
    crumbs: [[name]],
    data: upcoming
      ? [{ '@type': 'Event', name, description, startDate: dates[0], endDate: dates.at(-1), location: { '@type': 'Place', name: event.location, address: event.location }, organizer: provider(org) }]
      : [],
  };
};

const programmePage = (programme, { org }) => ({
  ownTab: true,
  title: programme.seoTitle || branded(programme.title, org.name),
  description: clip(programme.seoDescription || programme.heroIntro),
  image: programme.image,
  crumbs: [['Courses', '/courses'], [programme.title]],
  heading: programme.title,
  sections: pageText.programme(programme),
  data: [{ '@type': 'Course', name: programme.title, description: clip(programme.seoDescription || programme.heroIntro), url: `${base()}${programme.slug}`, provider: provider(org) }],
});

const lookUp = async (path, context) => {
  const programme = context.programmes.find((item) => item.slug === path);
  if (programme) return programmePage(programme, context);
  const course = path.match(/^\/courses\/([^/]+)$/);
  if (course) return coursePage(course[1], context);
  const blog = path.match(/^\/blogs\/([^/]+)$/);
  if (blog) return blogPage(blog[1], context);
  if (path === '/faccon26' || path === '/faccon27') return conferencePage(context);
  const page = context.pages.find((item) => item.path === path);
  if (!page) return null;
  const label = page.title.split(' | ')[0];
  return { title: page.title, description: page.description, crumbs: path === '/' ? [] : [[label]] };
};

/** Everything that goes in <head> for one address. status is 404 when there is no such page. */
const forPath = async (path) => {
  const context = await settings();
  const { org } = context;
  const page = await lookUp(path, context);
  if (!page) {
    return { status: 404, title: org.name, description: '', tags: [['meta', { name: 'robots', content: 'noindex' }]], data: [] };
  }

  const url = `${base()}${page.canonical ?? (path === '/' ? '/' : path)}`;
  const shareImage = page.image || org.shareImage;
  const meta = (key, name, content) => ['meta', { [key]: name, content }];
  const tags = [
    meta('name', 'description', page.description),
    ['link', { rel: 'canonical', href: url }],
    meta('property', 'og:site_name', org.name),
    meta('property', 'og:locale', 'en_IN'),
    meta('property', 'og:type', page.type ?? 'website'),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:url', url),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', page.title),
    meta('name', 'twitter:description', page.description),
    ...(shareImage ? [meta('property', 'og:image', absolute(shareImage)), meta('name', 'twitter:image', absolute(shareImage))] : []),
  ];

  const crumbs = page.crumbs.length && {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...page.crumbs].map(([name, href], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      ...(href && { item: `${base()}${href}` }),
    })),
  };
  const data = [{ '@context': 'https://schema.org', '@graph': [organisation(org), ...(crumbs ? [crumbs] : []), ...(page.data ?? [])] }];
  // text is a function so that it is only built for the HTML page, and left out of the /api/public/seo answer
  const text = async () => ({
    heading: page.heading ?? page.title.split(' | ')[0],
    sections: page.sections ?? (await pageText.other(path, context.programmes)),
    contact: [[org.street, org.city, org.postalCode].filter(Boolean).join(', '), org.phone, org.email].filter(Boolean),
  });
  // As on the old website, the browser tab shows the institute's name except on the programme and FACCON pages.
  // Share previews (og:title) still use each page's own title
  return { status: 200, title: page.ownTab ? page.title : org.name, description: page.description, tags, data, text };
};

/** Addresses for sitemap.xml */
const sitemapEntries = async () => {
  const { pages, programmes } = await settings();
  const [courses, blogs] = await Promise.all([
    Course.findAll({ attributes: ['slug', 'updatedAt'] }),
    Blog.findAll({ attributes: ['slug', 'updatedAt'] }),
  ]);
  return [
    ...pages.map((page) => ({ path: page.path })),
    { path: '/faccon27' },
    ...programmes.filter((item) => item.slug).map((item) => ({ path: item.slug })),
    ...courses.map((course) => ({ path: `/courses/${course.slug}`, updated: course.updatedAt })),
    ...blogs.map((blog) => ({ path: `/blogs/${blog.slug}`, updated: blog.updatedAt })),
  ].map((entry) => ({ ...entry, url: `${base()}${encodeURI(entry.path)}` }));
};

const llmsText = async () => pageText.llms({ ...(await settings()), base: base() });

module.exports = { forPath, sitemapEntries, llmsText, base };
