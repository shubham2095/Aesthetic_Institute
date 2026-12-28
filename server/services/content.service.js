// Home slides, testimonials and alumni videos
const { HeroSlide, Testimonial, AlumniVideo } = require('../models');
const ApiError = require('../utils/ApiError');
const createCrud = require('./crud.factory');

const hero = createCrud({ Model: HeroSlide, label: 'Hero slide', order: [['order', 'ASC']] });

const prepareTestimonial = async (data, current) => {
  const item = { type: 'image', ...current?.get({ plain: true }), ...data };
  if (data.image && data.videoUrl) throw ApiError.badRequest('A testimonial has either an image or a video, not both');
  if (item.type === 'video' && !item.videoUrl) throw ApiError.badRequest('Video URL is required for video testimonials');
  if (item.type === 'image' && !(item.name && item.image && item.content)) {
    throw ApiError.badRequest('Name, image and content are required for image testimonials');
  }
  // Clear the other media type when a testimonial is switched
  return item.type === 'video' ? { ...data, image: null } : { ...data, videoUrl: null };
};

const testimonials = createCrud({ Model: Testimonial, label: 'Testimonial', prepare: prepareTestimonial });
const alumni = createCrud({ Model: AlumniVideo, label: 'Alumni' });

module.exports = { hero, testimonials, alumni };
