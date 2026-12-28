const ApiError = require('../utils/ApiError');

/** Checks the request body against a zod schema; the cleaned values are in req.valid. */
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body ?? {});
  if (!result.success) {
    throw ApiError.badRequest(result.error.issues.map((i) => `${i.path.join('.') || 'body'}: ${i.message}`).join(', '));
  }
  req.valid = result.data;
  next();
};

module.exports = validate;
