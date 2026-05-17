function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || 500;
  const code = error.code || 'INTERNAL_ERROR';
  const message = error.isOperational ? error.message : 'Internal server error';

  console.error({
    code,
    message: error.message,
    method: req.method,
    path: req.originalUrl,
    details: error.details,
    stack: error.stack,
  });

  res.status(statusCode).json({
    error: {
      code,
      message,
    },
  });
}

module.exports = errorHandler;
