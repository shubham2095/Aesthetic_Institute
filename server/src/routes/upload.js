import { v2 as cloudinary } from 'cloudinary';
import { Router } from 'express';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import multer from 'multer';
import { config } from '../config.js';
import { HttpError } from '../lib/errors.js';
import { newId } from '../lib/model.js';
import { protect } from '../middleware/auth.js';

// SVG is left out on purpose: it can carry scripts
const EXTENSIONS = {
  'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif',
  'video/mp4': 'mp4', 'video/webm': 'webm',
};

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, done) =>
    EXTENSIONS[file.mimetype] ? done(null, true) : done(new HttpError(400, 'Only images, MP4 or WebM files are allowed')),
});

if (config.cloudinary) cloudinary.config(config.cloudinary);

const toCloudinary = (buffer) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: 'aesthetic-india-uploads', resource_type: 'auto' }, (error, result) =>
        error ? reject(error) : resolve(result.secure_url))
      .end(buffer);
  });

// Without Cloudinary keys (local development) files are kept on this computer
const toDisk = async (file) => {
  const folder = path.join(config.paths.uploads, 'media');
  const name = `${newId()}.${EXTENSIONS[file.mimetype]}`;
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, name), file.buffer);
  return `/uploads/media/${name}`;
};

const router = Router();
router.post('/', protect, upload.single('image'), async (req, res) => {
  if (!req.file) throw new HttpError(400, 'Please upload a file');
  const url = config.cloudinary ? await toCloudinary(req.file.buffer) : await toDisk(req.file);
  res.status(201).json({ success: true, data: url });
});

export default router;
