// For databases filled before the photos in ./files were compressed: stores the smaller copy under the same address.
// Uploads made in the admin live under media/ and are never touched.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const storage = require('../services/storage.service');

const ROOT = path.join(__dirname, 'files');

module.exports = {
  async up({ models }) {
    let replaced = 0;
    for (const file of await models.Media.findAll({ attributes: ['path', 'mime', 'checksum'] })) {
      const source = path.join(ROOT, file.path);
      if (file.path.startsWith('media/') || !fs.existsSync(source)) continue;
      const buffer = fs.readFileSync(source);
      if (crypto.createHash('sha1').update(buffer).digest('hex') === file.checksum) continue;
      await storage.remove(file.path);
      await storage.save(file.path, buffer, file.mime);
      replaced += 1;
    }
    console.log(`[seeders] ${replaced} pictures replaced with smaller copies`);
  },
};
