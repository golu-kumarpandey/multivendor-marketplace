const Admin = require("../modal/adminModal");
const Seller = require("../modal/sellerModal");
const successResponse = require("../utils/response");
const getUser = async (req, res, next) => {
  try {
    const role = req.role;
    const id = req.id;
    if (role === "admin") {
      const adminRecord = await Admin.findByPk(id, {
        attributes: {
          exclude: ["password"],
        },
      });

      if (!adminRecord) {
        return res.status(401).json({
          status: false,
          errorMessage: "Admin account not found",
        });
      }

      const adminData = adminRecord.toJSON();
      successResponse(res, 200, {
        // The Admin table is authoritative for admin identity. This also
        // keeps older rows with the old default role compatible.
        responseData: { ...adminData, role: "admin" },
      });
    } else if (role === "seller") {
      const sellerList = await Seller.findByPk(id, {
        attributes: {
          exclude: ["password"],
        },
        raw: true,
      });
      successResponse(res, 200, {
        responseData: sellerList,
      });
    } else {
      return res.status(401).json({
        status: false,
        errorMessage: "Invalid authentication session",
      });
    }
  } catch (err) {
    res.status(500).json({
      status: false,
      errMessage: err.message,
    });
  }
};

module.exports = {
  getUser,
};
