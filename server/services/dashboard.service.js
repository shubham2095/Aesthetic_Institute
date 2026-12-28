const { Course, Enrollment, Inquiry } = require('../models');

const growth = (now, before) => {
  if (!before) return `+${now}`;
  const change = Math.round(((now - before) / before) * 100);
  return `${change >= 0 ? '+' : ''}${change}%`;
};

const stats = async () => {
  const today = new Date();
  const month = (offset) => new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const [courses, inquiries, enrollments] = await Promise.all(
    [Course, Inquiry, Enrollment].map((Model) => Model.findAll({ attributes: ['createdAt'], raw: true })),
  );
  const inMonth = (rows, offset) => rows.filter((r) => r.createdAt >= month(offset) && r.createdAt < month(offset + 1)).length;

  return {
    totalCourses: courses.length,
    totalInquiries: inquiries.length,
    totalEnrollments: enrollments.length,
    coursesGrowth: growth(inMonth(courses, 0), inMonth(courses, -1)),
    inquiriesGrowth: growth(inMonth(inquiries, 0), inMonth(inquiries, -1)),
    enrollmentsGrowth: growth(inMonth(enrollments, 0), inMonth(enrollments, -1)),
    monthlyData: [-5, -4, -3, -2, -1, 0].map((offset) => ({
      month: month(offset).toLocaleString('en-US', { month: 'short' }),
      inquiries: inMonth(inquiries, offset),
      courses: inMonth(courses, offset),
      enrollments: inMonth(enrollments, offset),
    })),
  };
};

module.exports = { stats };
