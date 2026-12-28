import { Router } from 'express';
import { list } from '../lib/crud.js';
import { protect } from '../middleware/auth.js';
import { Course, Inquiry, Payment } from '../models.js';
import { withCourse } from './forms.js';

const router = Router();
router.use(protect);

const growth = (now, before, fallback) => {
  if (!before) return fallback;
  const change = Math.round(((now - before) / before) * 100);
  return `${change >= 0 ? '+' : ''}${change}%`;
};

router.get('/stats', async (req, res) => {
  const today = new Date();
  const month = (offset) => new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const [courses, inquiries, payments] = await Promise.all([Course.find(), Inquiry.find(), Payment.find({ status: 'Success' })]);

  const inMonth = (rows, offset) => rows.filter((r) => r.createdAt >= month(offset) && r.createdAt < month(offset + 1));
  const sum = (rows) => rows.reduce((total, row) => total + row.amount, 0);

  const monthlyData = [-5, -4, -3, -2, -1, 0].map((offset) => ({
    month: month(offset).toLocaleString('en-US', { month: 'short' }),
    inquiries: inMonth(inquiries, offset).length,
    courses: inMonth(courses, offset).length,
    payments: inMonth(payments, offset).length,
  }));

  res.json({
    success: true,
    data: {
      totalCourses: courses.length,
      totalInquiries: inquiries.length,
      totalPayments: payments.length,
      estimatedRevenue: `₹${(sum(payments) / 1000).toFixed(1)}k`,
      revenueGrowth: growth(sum(inMonth(payments, 0)), sum(inMonth(payments, -1)), '+100%'),
      inquiriesGrowth: growth(inMonth(inquiries, 0).length, inMonth(inquiries, -1).length, `+${inMonth(inquiries, 0).length}`),
      coursesGrowth: growth(inMonth(courses, 0).length, inMonth(courses, -1).length, `+${inMonth(courses, 0).length}`),
      monthlyData,
    },
  });
});

router.get('/registrations', async (req, res) => list(res, await withCourse(await Inquiry.find())));

export default router;
