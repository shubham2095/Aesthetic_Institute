const blogs = require('../services/blog.service');
const certificates = require('../services/certificate.service');
const conference = require('../services/conference.service');
const { hero, testimonials, alumni } = require('../services/content.service');
const courses = require('../services/course.service');
const leads = require('../services/lead.service');
const seo = require('../services/seo.service');
const settings = require('../services/setting.service');
const { ok, list, created } = require('../utils/respond');

const activeSlides = () => hero.list({ where: { isActive: true } });

// Everything the website needs before it can draw the first page
const bootstrap = async (req, res) => {
  const [content, courseList, slides] = await Promise.all([settings.all(), courses.list(), activeSlides()]);
  ok(res, { content, courses: courseList, slides });
};

const submit = (create) => async (req, res) => {
  const row = await create({ ...req.valid });
  created(res, { _id: row.id });
};

module.exports = {
  bootstrap,
  seo: async (req, res) => ok(res, await seo.forPath(String(req.query.path || '/').replace(/(.)\/+$/, '$1'))),
  courses: async (req, res) => list(res, await courses.listFiltered(req.query)),
  course: async (req, res) => ok(res, await courses.getByKey(String(req.params.key))),
  blogs: async (req, res) => list(res, await blogs.listByCategory(req.query.category)),
  blog: async (req, res) => ok(res, await blogs.getBySlug(req.params.slug)),
  countBlogView: async (req, res) => ok(res, await blogs.countView(req.params.slug)),
  slides: async (req, res) => list(res, await activeSlides()),
  testimonials: async (req, res) => list(res, await testimonials.list()),
  alumni: async (req, res) => list(res, await alumni.list()),
  conference: async (req, res) => ok(res, await conference.get()),

  verifyCertificate: async (req, res) => {
    const matches = await certificates.verify({ ...req.query, ...req.body });
    ok(res, matches.length === 1 ? matches[0] : matches, { count: matches.length, message: 'Certificate found successfully' });
  },

  submitInquiry: submit(leads.inquiries.create),
  submitFacconInquiry: submit(leads.facconInquiries.create),
  submitEnrollment: submit(leads.enrollments.create),
};
