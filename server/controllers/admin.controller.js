const blogs = require('../services/blog.service');
const certificates = require('../services/certificate.service');
const conference = require('../services/conference.service');
const { hero, testimonials, alumni } = require('../services/content.service');
const courses = require('../services/course.service');
const dashboard = require('../services/dashboard.service');
const leads = require('../services/lead.service');
const media = require('../services/media.service');
const settings = require('../services/setting.service');
const { ok, list, created } = require('../utils/respond');

/** Request handlers for a service made with createCrud. */
const crud = (service, label) => ({
  list: async (req, res) => list(res, await service.list()),
  get: async (req, res) => ok(res, await service.get(req.params.id)),
  create: async (req, res) => created(res, await service.create(req.valid)),
  update: async (req, res) => ok(res, await service.update(req.params.id, req.valid)),
  remove: async (req, res) => {
    await service.remove(req.params.id);
    res.json({ success: true, message: `${label} deleted successfully`, data: {} });
  },
});

const inquiries = {
  list: async (req, res) => list(res, await leads.inquiries.list()),
  remove: crud(leads.inquiries, 'Inquiry').remove,
};

module.exports = {
  courses: crud(courses, 'Course'),
  blogs: crud(blogs, 'Blog'),
  hero: crud(hero, 'Hero slide'),
  testimonials: crud(testimonials, 'Testimonial'),
  alumni: crud(alumni, 'Alumni'),
  certificates: {
    ...crud(certificates, 'Certificate'),
    list: async (req, res) => list(res, await certificates.search(String(req.query.search || '').trim())),
  },
  inquiries,
  facconInquiries: crud(leads.facconInquiries, 'Inquiry'),
  enrollments: crud(leads.enrollments, 'Enrollment'),

  conference: {
    get: async (req, res) => ok(res, await conference.get()),
    save: async (req, res) => ok(res, await conference.save(req.body ?? {})),
  },
  content: {
    list: async (req, res) => ok(res, await settings.all()),
    update: async (req, res) => ok(res, await settings.update(req.valid.key, req.valid.value)),
  },
  stats: async (req, res) => ok(res, await dashboard.stats()),
  registrations: inquiries.list,
  upload: async (req, res) => created(res, await media.saveUpload(req.file)),
};
