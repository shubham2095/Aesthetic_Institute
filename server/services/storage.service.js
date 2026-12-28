// File storage behind one small interface (save / find / read / remove), kept in MySQL.
// To move files to disk or a cloud later, only this file changes.
const crypto = require('crypto');
const { Media, MediaChunk, sequelize } = require('../models');

const CHUNK = 256 * 1024;

const find = (path) => Media.findOne({ where: { path } });

const save = (path, buffer, mime) =>
  sequelize.transaction(async (transaction) => {
    const checksum = crypto.createHash('sha1').update(buffer).digest('hex');
    const file = await Media.create({ path, mime, size: buffer.length, checksum }, { transaction });
    for (let seq = 0; seq * CHUNK < buffer.length; seq += 1) {
      const data = buffer.subarray(seq * CHUNK, (seq + 1) * CHUNK);
      await MediaChunk.create({ mediaId: file.id, seq, data }, { transaction });
    }
    return file;
  });

/** Bytes start..end (both included) of a stored file, one piece at a time. */
async function* read(file, start = 0, end = file.size - 1) {
  for (let seq = Math.floor(start / CHUNK); seq * CHUNK <= end; seq += 1) {
    const chunk = await MediaChunk.findOne({ where: { mediaId: file.id, seq }, raw: true });
    if (!chunk) return;
    const offset = seq * CHUNK;
    yield chunk.data.subarray(Math.max(0, start - offset), Math.min(chunk.data.length, end - offset + 1));
  }
}

const remove = (path) => Media.destroy({ where: { path } });

const publicUrl = (path) => `/uploads/${path}`;

module.exports = { find, save, read, remove, publicUrl };
