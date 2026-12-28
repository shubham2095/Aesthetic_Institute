const path = require('path');
const { DataTypes } = require('sequelize');
const { Umzug, SequelizeStorage } = require('umzug');
const sequelize = require('../config/db');

// Applied files are tracked in a table, so each one runs once per database
const createRunner = ({ folder, tableName, getContext }) =>
  new Umzug({
    migrations: {
      glob: ['*.js', { cwd: path.join(__dirname, '..', folder) }],
      resolve: ({ name, path: filePath, context }) => {
        const mod = require(filePath);
        return { name, up: async () => mod.up(context), down: async () => mod.down?.(context) };
      },
    },
    context: getContext,
    storage: new SequelizeStorage({
      sequelize,
      model: sequelize.define(
        `tracking_${tableName}`,
        { name: { type: DataTypes.STRING(191), primaryKey: true } },
        { tableName, timestamps: false },
      ),
    }),
    logger: {
      info: (message) => message?.event && message.name && console.log(`[${folder}] ${message.event}: ${message.name}`),
      warn: console.warn,
      error: console.error,
      debug: () => {},
    },
  });

const migrator = createRunner({ folder: 'migrations', tableName: 'schema_migrations', getContext: () => sequelize.getQueryInterface() });
// Models are loaded lazily so migrations can run before they are needed
const seeder = createRunner({ folder: 'seeders', tableName: 'schema_seeders', getContext: () => ({ sequelize, models: require('../models') }) });

module.exports = { runMigrations: () => migrator.up(), runSeeders: () => seeder.up() };
