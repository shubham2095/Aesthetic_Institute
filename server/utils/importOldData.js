// Usage: npm run db:import -- "C:\path\to\database"
// Brings the old website's certificates and form entries (mongoexport JSON files) into this database.
// Website content is already loaded by the seeders. Only rows that are not here yet are added, so it is safe to run again.
// The exports hold personal details: keep them outside the project so they are never committed.
const fs = require('fs');
const path = require('path');
const models = require('../models');
const storage = require('../services/storage.service');
const { detectFileType } = require('./fileType');
const { createOnce } = require('./seedHelpers');

const folder = path.resolve(process.argv[2] || '');

// {"$oid": "..."} and {"$date": "..."} become plain strings
const read = (name) => {
  const file = fs.readdirSync(folder).find((entry) => entry.endsWith(`.${name}.json`));
  if (!file) return [];
  return JSON.parse(fs.readFileSync(path.join(folder, file), 'utf8'), (key, value) => value?.$oid ?? value?.$date ?? value);
};

/** Downloads a picture from its old address into the database and returns its new address. */
const keepPicture = async (address, group) => {
  if (!address.startsWith('http')) return address;
  const key = `${group}/${path.basename(new URL(address).pathname)}`;
  if (!(await storage.find(key))) {
    const response = await fetch(address);
    if (!response.ok) throw new Error(`picture not available (${response.status})`);
    const buffer = Buffer.from(await response.arrayBuffer());
    const type = detectFileType(buffer);
    if (!type) throw new Error('not a picture');
    await storage.save(key, buffer, type.mime);
  }
  return storage.publicUrl(key);
};

const run = async (label, Model, rows, prepare) => {
  let added = 0;
  const problems = [];
  for (const row of rows) {
    try {
      if (await Model.findByPk(row._id)) continue;
      const { _id, __v, ...data } = row;
      if (await createOnce(Model, { id: _id }, await prepare(data))) added += 1;
    } catch (error) {
      // Only the id is shown, never the person's details
      problems.push(`${row._id}: ${error.errors?.[0]?.message || error.message}`);
    }
  }
  console.log(`[import] ${label}: ${added} added, ${rows.length - added - problems.length} already here, ${problems.length} failed`);
  problems.forEach((problem) => console.log(`  ${problem}`));
  if (problems.length) process.exitCode = 1;
};

(async () => {
  try {
    if (!process.argv[2] || !fs.existsSync(folder)) throw new Error('Give the folder that holds the JSON files');

    // Old enquiries point at a course by id; our copy of that course may have another id, so it is found by title
    const titles = Object.fromEntries(read('courses').map((course) => [course._id, course.title]));
    const courses = await models.Course.findAll({ attributes: ['id', 'title'] });
    const courseId = (old) => courses.find((course) => course.id === old || course.title === titles[old])?.id ?? null;

    await run('certificates', models.Certificate, read('certificates'), async (data) => ({
      ...data,
      image: await keepPicture(data.image, 'certificates'),
    }));
    await run('contact enquiries', models.Inquiry, read('inquiries'), async ({ courseInterest, ...data }) => ({
      ...data,
      courseId: courseId(courseInterest),
    }));
    await run('FACCON registrations', models.FacconInquiry, read('facconinquiries'), async (data) => data);
    await run('enrolments', models.Enrollment, read('enrollments'), async (data) => data);
  } catch (error) {
    console.error(`[import] ${error.message}`);
    process.exitCode = 1;
  } finally {
    await models.sequelize.close();
  }
})();
