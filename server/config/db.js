const { Sequelize } = require('sequelize');
const env = require('./env');

// Works with both MySQL and MariaDB (XAMPP). Tables are created only by migrations.
const sequelize = new Sequelize(env.db.name, env.db.user, env.db.password, {
  host: env.db.host,
  port: env.db.port,
  dialect: 'mysql',
  timezone: '+00:00',
  logging: false,
  dialectOptions: { charset: 'UTF8MB4_UNICODE_CI' },
  define: { underscored: true, timestamps: true, charset: 'utf8mb4', collate: 'utf8mb4_unicode_ci' },
  pool: { max: 10, min: 0, acquire: 30000, idle: 10000 },
});

module.exports = sequelize;
