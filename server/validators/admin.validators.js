const { z, text, required, link } = require('./fields');

const course = z.object({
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

const blog = z.object({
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

const hero = z.object({
  tagline: text().optional(),
  title: required(),
  subtitle: text(1000).optional(),
  image: required(1000),
  isActive: z.boolean().optional(),
  order: z.coerce.number().int().optional(),
});

const testimonial = z.object({
  name: text().optional(),
  content: text(10000).optional(),
  image: link().optional(),
  videoUrl: link().optional(),
  type: z.enum(['image', 'video']).optional(),
  isVerified: z.boolean().optional(),
});

const alumni = z.object({ videoUrl: required(1000), isVerified: z.boolean().optional() });

const certificate = z.object({
  name: required(),
  date: required(100),
  certificateNumber: required(100),
  image: required(1000),
  isVerified: z.boolean().optional(),
});

const section = z.object({ key: z.string().min(1).max(191), value: z.record(z.string(), z.any()) });

const status = (values) => z.object({ status: z.enum(values) });

module.exports = { course, blog, hero, testimonial, alumni, certificate, section, status };
