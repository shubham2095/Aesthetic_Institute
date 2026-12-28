import { Router } from 'express';
import { query } from '../db.js';
import { crud, list } from '../lib/crud.js';
import { found } from '../lib/errors.js';
import { slugify } from '../lib/model.js';
import * as schemas from '../lib/schemas.js';
import { protect } from '../middleware/auth.js';
import { Blog } from '../models.js';

const prepare = ({ slug, ...data }, current) => {
  if (slug) return { ...data, slug: slugify(slug) };
  return current?.slug ? data : { ...data, slug: slugify(data.title) };
};

const handlers = crud(Blog, schemas.blog, 'Blog', { prepare });
const router = Router();

router.get('/', async (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category : undefined;
  list(res, await Blog.find({ category }, { order: 'publishedDate DESC' }));
});
router.get('/:slug', async (req, res) => {
  res.json({ success: true, data: found(await Blog.findOne({ slug: req.params.slug }), 'Blog') });
});
router.patch('/:slug/view', async (req, res) => {
  await query('UPDATE blogs SET views = views + 1 WHERE slug = ?', [req.params.slug]);
  const blog = found(await Blog.findOne({ slug: req.params.slug }), 'Blog');
  res.json({ success: true, data: { views: blog.views } });
});
router.post('/', protect, handlers.create);
router.put('/:id', protect, handlers.update);
router.delete('/:id', protect, handlers.remove);

export default router;
