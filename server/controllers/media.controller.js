// Serves the pictures and videos stored in the database at /uploads/...
const { Readable } = require('stream');
const { pipeline } = require('stream/promises');
const storage = require('../services/storage.service');

const serve = async (req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  let path;
  try {
    path = decodeURIComponent(req.path).slice(1);
  } catch {
    return next();
  }
  const file = await storage.find(path);
  if (!file) return next();

  const etag = `"${file.checksum}"`;
  res.set({
    'Content-Type': file.mime,
    'Accept-Ranges': 'bytes',
    ETag: etag,
    // Uploads get a new random name each time, so they never change under the same address
    'Cache-Control': path.startsWith('media/') ? 'public, max-age=31536000, immutable' : 'public, max-age=604800',
  });
  if (req.headers['if-none-match'] === etag) return res.status(304).end();

  // Videos are fetched in parts
  let start = 0;
  let end = file.size - 1;
  const range = req.range(file.size);
  if (range === -1) return res.status(416).set('Content-Range', `bytes */${file.size}`).end();
  if (Array.isArray(range) && range.type === 'bytes' && range.length === 1) {
    [{ start, end }] = range;
    res.status(206).set('Content-Range', `bytes ${start}-${end}/${file.size}`);
  }
  res.set('Content-Length', String(end - start + 1));
  if (req.method === 'HEAD') return res.end();

  try {
    await pipeline(Readable.from(storage.read(file, start, end), { objectMode: false }), res);
  } catch (error) {
    // The browser closing the connection (seeking in a video) is normal
    if (error.code !== 'ERR_STREAM_PREMATURE_CLOSE') throw error;
  }
};

module.exports = { serve };
