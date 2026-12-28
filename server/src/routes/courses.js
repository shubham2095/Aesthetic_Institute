import { Router } from 'express';
import { crud, list } from '../lib/crud.js';
import { found } from '../lib/errors.js';
import { newId, slugify } from '../lib/model.js';
import * as schemas from '../lib/schemas.js';
import { protect } from '../middleware/auth.js';
import { Course } from '../models.js';

// Keep the paired fields in step, as the old model did before saving
const prepare = (data, current) => {
  const course = { ...data };
  const merged = { ...current, ...course };
  if (course.title && !course.course_name) course.course_name = course.title;
  if (!merged.slug) course.slug = slugify(merged.title);
  if (course.coverImage && !merged.cardImage) course.cardImage = course.coverImage;
  if (course.cardImage && !merged.coverImage) course.coverImage = course.cardImage;
  if (course.eligible?.length) {
    if (!merged.eligibleShort) course.eligibleShort = course.eligible.join(', ');
    if (!merged.whoCanApply) course.whoCanApply = course.eligible.join(', ');
  }
  course.curriculumTopics = course.curriculumTopics?.map((topic) => ({ ...topic, _id: topic._id || newId() }));
  return course;
};

const handlers = crud(Course, schemas.course, 'Course', { prepare });

const flag = (value) => (value === undefined ? undefined : value === 'true');

const getOne = async (req, res) => {
  const key = String(req.params.key);
  const course =
    (await Course.findById(key)) || (await Course.findOne({ slug: key })) || (await Course.findOne({ title: key }));
  found(course, 'Course');
  if (course.isParentCourse) {
    const children = await Course.find({ parentCourse: course.parentCourse || course.title });
    course.subCourses = children.filter((child) => child._id !== course._id);
  }
  res.json({ success: true, data: course });
};

const router = Router();

router.get('/', async (req, res) => {
  const { parentCourse, isParentCourse, isMfaCourse } = req.query;
  list(res, await Course.find({
    parentCourse: typeof parentCourse === 'string' ? parentCourse : undefined,
    isParentCourse: flag(isParentCourse),
    isMfaCourse: flag(isMfaCourse),
  }));
});
router.get('/slug/:key', getOne);
router.get('/:key', getOne);
router.post('/', protect, handlers.create);
router.put('/:id', protect, handlers.update);
router.delete('/:id', protect, handlers.remove);

export default router;
