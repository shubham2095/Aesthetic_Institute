// Public forms: anyone may submit, only admins may read or change
import { Router } from 'express';
import { z } from 'zod';
import { crud, list } from '../lib/crud.js';
import { found, validate } from '../lib/errors.js';
import * as schemas from '../lib/schemas.js';
import { protect } from '../middleware/auth.js';
import { formLimit } from '../middleware/limits.js';
import { Course, Enrollment, FacconInquiry, Inquiry } from '../models.js';

const submit = (model, schema, defaults = {}) => async (req, res) => {
  const data = await model.create({ ...validate(schema, req.body), ...defaults });
  res.status(201).json({ success: true, data: { _id: data._id } });
};

// --- Contact inquiries
export const withCourse = async (inquiries) => {
  const courses = new Map((await Course.find()).map((c) => [c._id, c.title]));
  return inquiries.map((item) => {
    const title = courses.get(item.courseInterest) || item.customCourseInterest;
    return { ...item, courseInterest: title ? { _id: item.courseInterest, title } : null };
  });
};

export const inquiries = Router();
inquiries.post('/', formLimit, async (req, res) => {
  const { courseInterest, ...data } = validate(schemas.inquiry, req.body);
  if (courseInterest) {
    const wanted = courseInterest.toLowerCase();
    const match = (await Course.find()).find((c) => c._id === courseInterest || c.title.toLowerCase().includes(wanted));
    if (match) data.courseInterest = match._id;
    else data.customCourseInterest = courseInterest;
  }
  const saved = await Inquiry.create(data);
  res.status(201).json({ success: true, data: { _id: saved._id } });
});
inquiries.get('/', protect, async (req, res) => list(res, await withCourse(await Inquiry.find())));
inquiries.delete('/:id', protect, crud(Inquiry, null, 'Inquiry').remove);

// --- FACCON inquiries and enrollments share the same admin actions
const managed = (router, model, label, statuses) => {
  const handlers = crud(model, null, label);
  const status = z.object({ status: z.enum(statuses) });
  router.get('/', protect, handlers.list);
  router.get('/:id', protect, handlers.get);
  router.put('/:id', protect, async (req, res) => {
    found(await model.findById(req.params.id), label);
    res.json({ success: true, data: await model.update(req.params.id, validate(status, req.body)) });
  });
  router.delete('/:id', protect, handlers.remove);
};

export const facconInquiries = Router();
facconInquiries.post('/', formLimit, submit(FacconInquiry, schemas.facconInquiry, { status: 'pending' }));
managed(facconInquiries, FacconInquiry, 'Inquiry', ['pending', 'contacted', 'resolved']);

export const enrollments = Router();
enrollments.post('/', formLimit, submit(Enrollment, schemas.enrollment, { status: 'pending' }));
managed(enrollments, Enrollment, 'Enrollment', ['pending', 'reviewed', 'contacted']);
