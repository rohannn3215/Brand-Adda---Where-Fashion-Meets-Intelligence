const { errorResponse } = require('../utils/apiResponse');

const requireAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return errorResponse(res, 'Access denied. Admin role required.', 403, 'FORBIDDEN_ADMIN_ONLY');
  }
};

module.exports = {
  requireAdmin
};
