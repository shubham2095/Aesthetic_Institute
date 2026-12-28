// Creates the database and tables, then fills empty content tables from ./seed.
// Safe to run again: existing rows are never changed or removed.
import { readFile } from 'node:fs/promises';
import mysql from 'mysql2/promise';
import { config } from '../src/config.js';

const read = (file) => readFile(new URL(file, import.meta.url), 'utf8');
const seed = async (name) => JSON.parse(await read(`./seed/${name}.json`));

const { database, ...server } = config.db;
const connection = await mysql.createConnection({ ...server, multipleStatements: true });
// On shared hosting the database is created in the control panel instead
await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`).catch(() => {});
await connection.query(`USE \`${database}\``);
await connection.query(await read('./schema.sql'));
await connection.end();

const { pool } = await import('../src/db.js');
const models = await import('../src/models.js');

const load = async (label, model, rows) => {
  if (await model.count()) return console.log(`${label}: already has data, skipped`);
  for (const row of rows) await model.create(row);
  console.log(`${label}: added ${rows.length}`);
};

await load('courses', models.Course, await seed('courses'));
await load('blogs', models.Blog, await seed('blogs'));
await load('slides', models.Hero, await seed('hero'));
await load('testimonials', models.Testimonial, await seed('testimonials'));
await load('alumni videos', models.Alumni, await seed('alumni'));
const { _id, createdAt, updatedAt, __v, ...conference } = await seed('conference-data');
await load('conference page', models.Conference, [{ _id, createdAt, updatedAt, data: conference }]);

await pool.end();
