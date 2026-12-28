import { Router } from 'express';
import { crud, list } from '../lib/crud.js';
import { HttpError } from '../lib/errors.js';
import * as schemas from '../lib/schemas.js';
import { protect } from '../middleware/auth.js';
import { verifyLimit } from '../middleware/limits.js';
import { Certificate } from '../models.js';

const like = (text) => `%${text.replace(/[\\%_]/g, '\\$&')}%`;

// I, l and 1 look alike on printed certificates, so treat them as the same
const loose = (text) => text.toLowerCase().replace(/[il]/g, '1');
const looseColumn = "REPLACE(REPLACE(LOWER(certificateNumber), 'i', '1'), 'l', '1') = ?";

const verify = async (req, res) => {
  const input = { ...req.query, ...req.body };
  const number = String(input.certificateNumber || input.certificateNo || '').trim();
  const name = String(input.name || '').trim();
  if (!number) throw new HttpError(400, 'Please provide the certificate number');

  const byNumber = { sql: looseColumn, params: [loose(number)] };
  let matches = name
    ? await Certificate.find({}, { extra: { sql: `${looseColumn} AND name LIKE ?`, params: [loose(number), like(name)] } })
    : [];
  if (!matches.length) matches = await Certificate.find({}, { extra: byNumber });
  if (!matches.length) throw new HttpError(404, 'No certificate found matching the provided details.');

  res.json({ success: true, count: matches.length, message: 'Certificate found successfully', data: matches.length === 1 ? matches[0] : matches });
};

const handlers = crud(Certificate, schemas.certificate, 'Certificate');
const router = Router();

router.route('/verify').get(verifyLimit, verify).post(verifyLimit, verify);
router.get('/', protect, async (req, res) => {
  const search = String(req.query.search || '').trim();
  const extra = search ? { sql: '(name LIKE ? OR certificateNumber LIKE ?)', params: [like(search), like(search)] } : undefined;
  list(res, await Certificate.find({}, { extra }));
});
router.get('/:id', protect, handlers.get);
router.post('/', protect, handlers.create);
router.put('/:id', protect, handlers.update);
router.delete('/:id', protect, handlers.remove);

export default router;
