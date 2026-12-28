import { defineModel } from './lib/model.js';

export const Admin = defineModel('admins', { name: 'string', email: 'string', passwordHash: 'string' });

export const Course = defineModel('courses', {
  title: 'string', course_name: 'string', slug: 'string', subTitle: 'string', parentCourse: 'string',
  isParentCourse: 'bool', isMfaCourse: 'bool', badge: 'string', certificateBadge: 'string', dates: 'string',
  location: 'string', emiAvailable: 'bool', duration: 'string', mode: 'string', fee: 'string', eligible: 'json',
  eligibleShort: 'string', whoCanApply: 'string', cardImage: 'string', coverImage: 'string', curriculumTopics: 'json',
});

export const Blog = defineModel('blogs', {
  title: 'string', category: 'string', content: 'json', description: 'string', slug: 'string', publishedDate: 'date',
  author: 'string', locale: 'string', faqs: 'json', keywords: 'string', views: 'number', image: 'string',
});

export const Hero = defineModel('heroes', {
  tagline: 'string', title: 'string', subtitle: 'string', image: 'string', isActive: 'bool', order: 'number',
});

export const Testimonial = defineModel('testimonials', {
  name: 'string', content: 'string', image: 'string', videoUrl: 'string', type: 'string', isVerified: 'bool',
});

export const Alumni = defineModel('alumni', { videoUrl: 'string', isVerified: 'bool' });

export const Certificate = defineModel('certificates', {
  name: 'string', date: 'string', certificateNumber: 'string', image: 'string', isVerified: 'bool',
});

export const Conference = defineModel('conference_data', { data: 'json' });

export const Inquiry = defineModel('inquiries', {
  fullName: 'string', email: 'string', phone: 'string', courseInterest: 'string', customCourseInterest: 'string',
  message: 'string', isRead: 'bool',
});

export const FacconInquiry = defineModel('faccon_inquiries', {
  name: 'string', email: 'string', phone: 'string', title: 'string', category: 'string', status: 'string',
});

export const Enrollment = defineModel('enrollments', {
  fullName: 'string', email: 'string', phone: 'string', qualification: 'string', city: 'string', address: 'string',
  status: 'string',
});

export const Payment = defineModel('payments', {
  merchantTxnNo: 'string', amount: 'number', currency: 'string', status: 'string', paymentMethod: 'string',
  customerDetails: 'json', gatewayResponse: 'json', verificationNote: 'string', courseId: 'string', txnDate: 'string',
});
