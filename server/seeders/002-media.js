// Loads every picture and video in ./files into the database, at /uploads/<same path>
const fs = require('fs');
const path = require('path');
const storage = require('../services/storage.service');
const { detectFileType } = require('../utils/fileType');

const ROOT = path.join(__dirname, 'files');
const walk = (folder) =>
  fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(folder, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });

module.exports = {
  async up() {
    let added = 0;
    for (const file of walk(ROOT)) {
      const key = path.relative(ROOT, file).split(path.sep).join('/');
      if (await storage.find(key)) continue;
      const buffer = fs.readFileSync(file);
      const mime = detectFileType(buffer)?.mime;
      if (!mime) throw new Error(`Unrecognised file type: ${key}`);
      await storage.save(key, buffer, mime);
      added += 1;
    }
    console.log(`[seeders] ${added} pictures and videos stored in the database`);
  },
};
