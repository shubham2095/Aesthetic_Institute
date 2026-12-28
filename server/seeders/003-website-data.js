// Courses, blogs, slides, testimonials, alumni videos and the FACCON page
const { createOnce } = require('../utils/seedHelpers');

module.exports = {
  async up({ models }) {
    const { Course, Blog, HeroSlide, Testimonial, AlumniVideo, Conference } = models;
    for (const course of require('./data/courses.json')) await createOnce(Course, { slug: course.slug }, course);
    for (const blog of require('./data/blogs.json')) await createOnce(Blog, { slug: blog.slug }, blog);
    for (const slide of require('./data/hero.json')) await createOnce(HeroSlide, { title: slide.title }, slide);
    for (const item of require('./data/testimonials.json')) await createOnce(Testimonial, { id: item._id }, item);
    for (const video of require('./data/alumni.json')) await createOnce(AlumniVideo, { videoUrl: video.videoUrl }, video);
    if (!(await Conference.count())) {
      const { _id, createdAt, updatedAt, __v, ...data } = require('./data/conference-data.json');
      await Conference.create({ data });
    }
  },
};
