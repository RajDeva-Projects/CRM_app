const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || res.statusCode || 500;
  if (statusCode < 400) statusCode = 500;

  if (err.code === 11000) {
    statusCode = 409;
  }

  res.status(statusCode).json({
    message: err.code === 11000 ? 'A record with this email already exists' : err.message || 'Server error',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
};

module.exports = errorHandler;
