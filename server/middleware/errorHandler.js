const { UniqueConstraintError, ValidationError } = require('sequelize');
const env = require('../config/env');
const ApiError = require('../utils/ApiError');

const notFound = (req, res, next) => next(ApiError.notFound('Not found'));

const errorHandler = (error, req, res, next) => {
  if (res.headersSent) return next(error);

  let status = error.status || error.statusCode || 500;
  let message = error.message;
  if (error instanceof UniqueConstraintError) [status, message] = [400, 'That value already exists'];
  else if (error instanceof ValidationError) status = 400;
  else if (error.name === 'MulterError') status = error.code === 'LIMIT_FILE_SIZE' ? 413 : 400;

  if (status >= 500) {
    // Request bodies are never logged: they hold visitors' details
    console.error(`[error] ${req.method} ${req.path}`, error);
    if (env.isProd) message = 'Something went wrong on the server';
  }
  res.status(status).json({ success: false, message, error: message });
};

module.exports = { notFound, errorHandler };
