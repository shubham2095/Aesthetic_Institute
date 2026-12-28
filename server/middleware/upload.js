const multer = require('multer');

// Big enough for the home page video. Files are held in memory just long enough to reach the database.
const MAX_FILE_BYTES = 100 * 1024 * 1024;

const memoryUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_FILE_BYTES, files: 1 } });

const uploadSingle = (field) => memoryUpload.single(field);

module.exports = { uploadSingle };
