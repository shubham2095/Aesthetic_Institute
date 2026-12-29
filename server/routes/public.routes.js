const router = require('express').Router();
const controller = require('../controllers/public.controller');
const { formLimiter, verifyLimiter } = require('../middleware/rateLimit');
const validate = require('../middleware/validate');
const schemas = require('../validators/public.validators');

router.get('/bootstrap', controller.bootstrap);
router.get('/seo', controller.seo);
router.get('/courses', controller.courses);
router.get('/courses/:key', controller.course);
router.get('/blogs', controller.blogs);
router.get('/blogs/:slug', controller.blog);
router.patch('/blogs/:slug/view', controller.countBlogView);
router.get('/hero', controller.slides);
router.get('/testimonials', controller.testimonials);
router.get('/alumni', controller.alumni);
router.get('/conference-data', controller.conference);
router.route('/certificates/verify').get(verifyLimiter, controller.verifyCertificate).post(verifyLimiter, controller.verifyCertificate);

router.post('/inquiries', formLimiter, validate(schemas.inquiry), controller.submitInquiry);
router.post('/faccon-inquiries', formLimiter, validate(schemas.facconInquiry), controller.submitFacconInquiry);
router.post('/enrollments', formLimiter, validate(schemas.enrollment), controller.submitEnrollment);

module.exports = router;
