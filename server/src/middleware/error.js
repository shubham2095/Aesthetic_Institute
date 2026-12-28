export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) return next(error);

  let status = error.status || error.statusCode || 500;
  let message = error.message;
  if (error.code === 'ER_DUP_ENTRY') [status, message] = [400, 'That value already exists'];
  if (error.name === 'MulterError') status = 400;

  if (status >= 500) {
    console.error(error);
    message = 'Something went wrong on the server';
  }
  res.status(status).json({ success: false, message, error: message });
};
