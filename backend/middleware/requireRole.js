const AppError = require("../utils/appError");

const requireRole = (...allowedRoles) => (req, res, next) => {
  if (!allowedRoles.includes(req.role)) {
    return next(new AppError("You are not authorized for this resource", 403));
  }

  next();
};

module.exports = requireRole;
