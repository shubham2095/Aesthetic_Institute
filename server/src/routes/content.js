// Hero slides, testimonials and alumni videos
import { Router } from 'express';
import { crud, list } from '../lib/crud.js';
import { HttpError } from '../lib/errors.js';
import * as schemas from '../lib/schemas.js';
import { protect } from '../middleware/auth.js';
import { Alumni, Hero, Testimonial } from '../models.js';

const resource = (router, handlers) => {
  router.get('/', handlers.list);
  router.get('/:id', handlers.get);
  router.post('/', protect, handlers.create);
  router.put('/:id', protect, handlers.update);
  router.delete('/:id', protect, handlers.remove);
  return router;
};

export const hero = Router();
hero.get('/', async (req, res) => list(res, await Hero.find({ isActive: true }, { order: '`order` ASC' })));
hero.get('/admin', protect, async (req, res) => list(res, await Hero.find({}, { order: '`order` ASC' })));
resource(hero, crud(Hero, schemas.hero, 'Hero slide'));

const checkTestimonial = (data, current) => {
  const item = { type: 'image', ...current, ...data };
  if (data.image && data.videoUrl) throw new HttpError(400, 'A testimonial has either an image or a video, not both');
  if (item.type === 'video' && !item.videoUrl) throw new HttpError(400, 'Video URL is required for video testimonials');
  if (item.type === 'image' && !(item.name && item.image && item.content)) {
    throw new HttpError(400, 'Name, image and content are required for image testimonials');
  }
  // Clear the other media type when a testimonial is switched
  return item.type === 'video' ? { ...data, image: null } : { ...data, videoUrl: null };
};

export const testimonials = resource(Router(), crud(Testimonial, schemas.testimonial, 'Testimonial', { prepare: checkTestimonial }));
export const alumni = resource(Router(), crud(Alumni, schemas.alumni, 'Alumni'));
