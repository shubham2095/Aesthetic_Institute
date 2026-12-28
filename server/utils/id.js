const { randomBytes } = require('crypto');

// 24 hex characters, the same shape as the ids of the old site
const newId = () => randomBytes(12).toString('hex');

module.exports = { newId };
