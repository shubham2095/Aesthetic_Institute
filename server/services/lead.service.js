// Everything visitors send from the website: contact enquiries, FACCON registrations and enrolments
const { Course, Enrollment, FacconInquiry, Inquiry } = require('../models');
const createCrud = require('./crud.factory');

const inquiryCrud = createCrud({ Model: Inquiry, label: 'Inquiry' });

const createInquiry = async ({ courseInterest, ...data }) => {
  if (courseInterest) {
    const wanted = courseInterest.toLowerCase();
    const courses = await Course.findAll({ attributes: ['id', 'title'] });
    const match = courses.find((course) => course.id === courseInterest || course.title.toLowerCase().includes(wanted));
    if (match) data.courseId = match.id;
    else data.customCourseInterest = courseInterest;
  }
  return inquiryCrud.create(data);
};

const listInquiries = async () => {
  const rows = await inquiryCrud.list({ include: [{ model: Course, as: 'course', attributes: ['id', 'title'] }] });
  return rows.map((row) => {
    const { course, courseId, ...item } = row.toJSON();
    const title = course?.title || row.customCourseInterest;
    return { ...item, courseInterest: title ? { _id: courseId, title } : null };
  });
};

module.exports = {
  inquiries: { create: createInquiry, list: listInquiries, remove: inquiryCrud.remove },
  facconInquiries: createCrud({ Model: FacconInquiry, label: 'Inquiry' }),
  enrollments: createCrud({ Model: Enrollment, label: 'Enrollment' }),
};
