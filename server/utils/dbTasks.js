/** Database commands used by the db:* npm scripts: create | migrate | seed | setup | reset */
const mysql = require('mysql2/promise');
const env = require('../config/env');
const sequelize = require('../config/db');
const { runMigrations, runSeeders } = require('./migrator');

const create = async () => {
  if (!/^[A-Za-z0-9_]+$/.test(env.db.name)) throw new Error('DB_NAME may only contain letters, numbers and underscores');
  const { host, port, user, password, name } = env.db;
  const connection = await mysql.createConnection({ host, port, user, password });
  try {
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${name}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log(`[db] database "${name}" is ready`);
  } finally {
    await connection.end();
  }
};

const reset = async () => {
  if (env.isProd) throw new Error('db:reset drops every table and is blocked when NODE_ENV=production');
  await sequelize.getQueryInterface().dropAllTables();
  await runMigrations();
  await runSeeders();
};

const tasks = {
  create,
  migrate: runMigrations,
  seed: runSeeders,
  setup: async () => { await create(); await runMigrations(); await runSeeders(); },
  reset,
};

(async () => {
  const task = tasks[process.argv[2]];
  try {
    if (!task) throw new Error(`Use one of: ${Object.keys(tasks).join(', ')}`);
    await task();
  } catch (error) {
    console.error(`[db] ${error.message}`);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
})();
