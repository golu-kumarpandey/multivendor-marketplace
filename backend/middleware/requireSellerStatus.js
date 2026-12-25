const AppError = require("../utils/appError");

const requireSellerStatus = (...allowedStatuses) => (req, res, next) => {
  if (req.role !== "seller") {
    return next(new AppError("Seller access is required", 403));
  }

  const currentStatus = String(req.sellerStatus || "").toLowerCase();
  const allowed = allowedStatuses.map((status) => String(status).toLowerCase());

  if (!allowed.includes(currentStatus)) {
    return next(new AppError("Your seller account cannot perform this action", 403));
  }

  next();
};

module.exports = requireSellerStatus;
