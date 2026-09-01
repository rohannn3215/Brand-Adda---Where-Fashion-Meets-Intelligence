const logger = require('../utils/logger');
const { errorResponse } = require('../utils/apiResponse');

const notFound = (req, res, next) => {
  return errorResponse(res, `Route not found - ${req.originalUrl}`, 404, 'NOT_FOUND');
};

const errorHandler = (err, req, res, next) => {
  logger.error(err.message, err.stack);

  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'Internal Server Error';
  let errorCode = 'SERVER_ERROR';

  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 404;
    message = 'Resource not found';
    errorCode = 'INVALID_ID';
  } else if (err.code === 11000) {
    statusCode = 400;
    message = 'Duplicate field value entered';
    errorCode = 'DUPLICATE_KEY';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map(val => val.message).join(', ');
    errorCode = 'VALIDATION_ERROR';
  }

  return errorResponse(res, message, statusCode, errorCode);
};

module.exports = {
  notFound,
  errorHandler
};
