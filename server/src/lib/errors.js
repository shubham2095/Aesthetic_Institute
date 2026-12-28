export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const found = (value, label) => {
  if (!value) throw new HttpError(404, `${label} not found`);
  return value;
};

// Validate a request body against a zod schema; unknown fields are dropped
export const validate = (schema, body) => {
  const result = schema.safeParse(body ?? {});
  if (result.success) return result.data;
  const message = result.error.issues.map((i) => `${i.path.join('.') || 'body'}: ${i.message}`).join(', ');
  throw new HttpError(400, message);
};
