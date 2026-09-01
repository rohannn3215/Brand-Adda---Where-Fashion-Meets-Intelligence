const { errorResponse } = require('../utils/apiResponse');

const validateRequest = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (error) {
    const formattedErrors = error.errors ? error.errors.map(err => ({
      field: err.path.join('.'),
      message: err.message
    })) : [];
    return errorResponse(res, 'Validation failed', 400, 'VALIDATION_ERROR', formattedErrors);
  }
};

module.exports = {
  validateRequest
};
