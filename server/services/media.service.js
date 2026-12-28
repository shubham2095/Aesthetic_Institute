const ApiError = require('../utils/ApiError');
const { detectFileType } = require('../utils/fileType');
const { newId } = require('../utils/id');
const storage = require('./storage.service');

/** Stores an uploaded picture or video in the database and returns its address. */
const saveUpload = async (file) => {
  if (!file) throw ApiError.badRequest('Please upload a file');
  const type = detectFileType(file.buffer);
  if (!type) throw ApiError.badRequest('Only JPEG, PNG, WebP, GIF, AVIF, MP4 or WebM files are allowed');
  const path = `media/${newId()}${type.extension}`;
  await storage.save(path, file.buffer, type.mime);
  return storage.publicUrl(path);
};

module.exports = { saveUpload };
