const fs = require('fs');
const path = require('path');
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const { newId } = require('../utils/id');

// Every row has a text id, and leaves the server as { _id, ... } without empty fields
const define = (name, attributes, tableName) => {
  const model = sequelize.define(
    name,
    { id: { type: DataTypes.CHAR(24), primaryKey: true, defaultValue: newId }, ...attributes },
    { tableName },
  );
  model.prototype.toJSON = function toJSON() {
    const { id, ...values } = this.get({ plain: true });
    return { _id: id, ...Object.fromEntries(Object.entries(values).filter(([, value]) => value !== null)) };
  };
  return model;
};

const models = {};
for (const file of fs.readdirSync(__dirname)) {
  if (file === 'index.js' || !file.endsWith('.js')) continue;
  const model = require(path.join(__dirname, file))(define, DataTypes);
  models[model.name] = model;
}

const { Media, MediaChunk, Course, Inquiry } = models;
Media.hasMany(MediaChunk, { foreignKey: 'mediaId', as: 'chunks', onDelete: 'CASCADE' });
Inquiry.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });

module.exports = { ...models, sequelize };
