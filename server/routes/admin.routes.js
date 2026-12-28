const router = require('express').Router();
const c = require('../controllers/admin.controller');
const { authenticate } = require('../middleware/auth');
const { uploadSingle } = require('../middleware/upload');
const validate = require('../middleware/validate');
const s = require('../validators/admin.validators');

router.use(authenticate);

/** Standard routes for a table managed by createCrud. */
const crudRoutes = (path, controller, schema) => {
  router.get(path, controller.list);
  router.get(`${path}/:id`, controller.get);
  router.post(path, validate(schema), controller.create);
  router.put(`${path}/:id`, validate(schema.partial()), controller.update);
  router.delete(`${path}/:id`, controller.remove);
};

crudRoutes('/courses', c.courses, s.course);
crudRoutes('/blogs', c.blogs, s.blog);
crudRoutes('/hero', c.hero, s.hero);
crudRoutes('/testimonials', c.testimonials, s.testimonial);
crudRoutes('/alumni', c.alumni, s.alumni);
crudRoutes('/certificates', c.certificates, s.certificate);

router.get('/inquiries', c.inquiries.list);
router.delete('/inquiries/:id', c.inquiries.remove);

// Visitors create these; staff may only read, change the status or delete
for (const [path, controller, statuses] of [
  ['/faccon-inquiries', c.facconInquiries, ['pending', 'contacted', 'resolved']],
  ['/enrollments', c.enrollments, ['pending', 'reviewed', 'contacted']],
]) {
  router.get(path, controller.list);
  router.get(`${path}/:id`, controller.get);
  router.put(`${path}/:id`, validate(s.status(statuses)), controller.update);
  router.delete(`${path}/:id`, controller.remove);
}

router.get('/conference-data', c.conference.get);
router.put('/conference-data', c.conference.save);
router.get('/content', c.content.list);
router.put('/content', validate(s.section), c.content.update);
router.get('/stats', c.stats);
router.get('/registrations', c.registrations);
router.post('/upload', uploadSingle('image'), c.upload);

module.exports = router;
