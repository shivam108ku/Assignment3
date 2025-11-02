const { errorResponse } = require('../utils/responses');

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json(
    errorResponse(message, statusCode)
  );
};

module.exports = errorHandler;
