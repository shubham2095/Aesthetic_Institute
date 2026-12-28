import { z } from 'zod';

const text = (max = 255) => z.string().trim().max(max);
const required = (max = 255) => text(max).min(1, 'Required');
const link = () => text(1000);
const email = z.string().trim().toLowerCase().pipe(z.email('Please add a valid email'));
const phone = text(20).min(6, 'Please add a valid phone number');

export const course = z.object({
  title: required(),
  course_name: text().optional(),
  slug: text().optional(),
  subTitle: text().optional(),
  parentCourse: text().nullish(),
  isParentCourse: z.boolean().optional(),
  isMfaCourse: z.boolean().optional(),
  badge: text().optional(),
  certificateBadge: text().optional(),
  dates: text().optional(),
  location: text().optional(),
  emiAvailable: z.boolean().optional(),
  duration: text().optional(),
  mode: text().optional(),
  fee: text().optional(),
  eligible: z.array(text()).optional(),
  eligibleShort: text(1000).optional(),
  whoCanApply: text(2000).optional(),
  cardImage: link().optional(),
  coverImage: link().optional(),
  curriculumTopics: z
    .array(z.object({ _id: z.string().optional(), title: required(), image: link().optional(), subTopics: z.array(text(1000)).default([]) }))
    .optional(),
});

export const blog = z.object({
  title: required(),
  category: required(),
  content: z.union([z.string().min(1), z.array(z.any()), z.record(z.string(), z.any())]),
  description: text(2000).optional(),
  slug: text().optional(),
  publishedDate: z.coerce.date().optional(),
  author: text().optional(),
  locale: text(10).optional(),
  faqs: z.array(z.object({ _id: z.string().optional(), question: text(1000).optional(), answer: text(10000).optional() })).optional(),
  keywords: text(2000).optional(),
  image: required(1000),
});

export const hero = z.object({
  tagline: text().optional(),
  title: required(),
  subtitle: text(1000).optional(),
  image: required(1000),
  isActive: z.boolean().optional(),
  order: z.coerce.number().int().optional(),
});

export const testimonial = z.object({
  name: text().optional(),
  content: text(10000).optional(),
  image: link().optional(),
  videoUrl: link().optional(),
  type: z.enum(['image', 'video']).optional(),
  isVerified: z.boolean().optional(),
});

export const alumni = z.object({ videoUrl: required(1000), isVerified: z.boolean().optional() });

export const certificate = z.object({
  name: required(),
  date: required(100),
  certificateNumber: required(100),
  image: required(1000),
  isVerified: z.boolean().optional(),
});

export const inquiry = z.object({
  fullName: required(),
  email,
  phone,
  courseInterest: text().optional(),
  message: required(5000),
});

export const facconInquiry = z.object({
  name: required(),
  email,
  phone,
  title: required(),
  category: z.enum(['Doctor', 'Medical Student', 'Industry Professional']),
});

export const enrollment = z.object({
  fullName: required(),
  email,
  phone,
  qualification: required(),
  city: required(),
  address: required(1000),
});

export const login = z.object({ email, password: z.string().min(1).max(200) });

export const order = z.object({
  firstName: required(100),
  lastName: required(100),
  companyName: text().optional(),
  phone,
  email,
  country: text(100).optional(),
  state: text(100).optional(),
  addressLine1: required(500),
  addressLine2: text(500).optional(),
  city: required(100),
  pinCode: required(12),
  orderNotes: text(2000).optional(),
  paymentMethod: z.enum(['COD', 'Online']),
  amount: z.coerce.number().positive(),
});

export const payment = z.object({
  amount: z.coerce.number().positive(),
  customerName: text().optional(),
  customerEmail: email,
  customerMobile: phone,
});
