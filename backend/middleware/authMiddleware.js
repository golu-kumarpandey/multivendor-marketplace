const jwt = require("jsonwebtoken");
const AppError = require("../utils/appError");
const Admin = require("../modal/adminModal");
const Seller = require("../modal/sellerModal");

const authMiddleWare = async (req, res, next) => {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      return next(new AppError("Authentication required", 401));
    }

    const decodedToken = jwt.verify(token, process.env.SECRET_KEY);
    const role = decodedToken.role;
    const Model = role === "admin" ? Admin : role === "seller" ? Seller : null;

    if (!Model || !decodedToken.id) {
      return next(new AppError("Invalid authentication session", 401));
    }

    const user = await Model.findByPk(decodedToken.id, {
      attributes: { exclude: ["password"] },
      raw: true,
    });

    // The Admin table itself represents admin accounts. Older admin rows may
    // still contain the old default role value, so only sellers need a stored
    // role check here.
    if (!user || (role === "seller" && user.role !== "seller")) {
      return next(new AppError("Invalid authentication session", 401));
    }

    req.id = user.id;
    req.role = role;
    req.authUser = user;
    req.sellerStatus = role === "seller" ? user.status : undefined;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError" || err.name === "JsonWebTokenError") {
      return next(new AppError("Invalid or expired session", 401));
    }

    return next(err);
  }
};
module.exports = authMiddleWare;
