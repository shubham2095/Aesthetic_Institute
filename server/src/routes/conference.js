import { Router } from 'express';
import { z } from 'zod';
import { found, validate } from '../lib/errors.js';
import { protect } from '../middleware/auth.js';
import { Conference } from '../models.js';

// The FACCON page is one free-form document
const schema = z.looseObject({});

const current = async () => (await Conference.find({}, { limit: 1 }))[0];

const present = (row) => ({ ...row.data, _id: row._id, createdAt: row.createdAt, updatedAt: row.updatedAt });

const save = async (req, res) => {
  const { _id, createdAt, updatedAt, __v, ...changes } = validate(schema, req.body);
  const row = await current();
  const saved = row
    ? await Conference.update(row._id, { data: { ...row.data, ...changes } })
    : await Conference.create({ data: changes });
  res.json({ success: true, data: present(saved) });
};

const router = Router();
router.get('/', async (req, res) => res.json({ success: true, data: present(found(await current(), 'Conference data')) }));
router.post('/', protect, save);
router.put('/', protect, save);

export default router;
