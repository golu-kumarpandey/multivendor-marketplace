const Admin = require("../modal/adminModal");
const AppError = require("../utils/appError");
const createToken = require("../utils/createToken");
const isPasswordMatch = require("../utils/isMatchPassword");
const setCookies = require("../utils/setCookies");
const asyncHandler = require("express-async-handler");
const successResponse = require("../utils/response");

const createAdmin = asyncHandler(async (req, res) => {
  const { name, email, password, image } = req.body;
  const normalizedEmail =
    typeof email === "string" ? email.trim().toLowerCase() : "";

  if (!name?.trim() || !normalizedEmail || !password) {
    throw new AppError("name, email and password are required", 400);
  }

  if (password.length < 6) {
    throw new AppError("password must be at least 6 characters", 400);
  }

  const existingAdmin = await Admin.findOne({
    where: { email: normalizedEmail },
  });
  if (existingAdmin) {
    throw new AppError("an admin with this email already exists", 409);
  }

  await Admin.create({
    name: name.trim(),
    email: normalizedEmail,
    password,
    image: image || "",
    role: "admin",
  });

  successResponse(res, 201, {
    message: "admin created successfully",
  });
});

const loginAdmin = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;
  console.log(email, password, "admin details");
  const adminDetails = await Admin.findOne({
    where: {
      email: email,
    },
    raw: true,
  });

  if (adminDetails) {
    const hasedPassword = adminDetails.password;
    const isMatch = await isPasswordMatch(password, hasedPassword);
    if (isMatch) {
      const payload = {
        id: adminDetails.id,
        // Every account in the Admin table must receive admin permissions,
        // including accounts created before role assignment was fixed.
        role: "admin",
      };
      const token = createToken(payload);
      setCookies(res, token);
      successResponse(res, 200, {
        token,
        message: "login sucessfull",
      });
    } else {
      next(new AppError("password not matched", 400));
    }
  } else {
    next(new AppError("email not found", 400));
  }
});

const getAdmin = asyncHandler(async (req, res) => {
  const adminList = await Admin.findAll({ raw: true });
  successResponse(res, 200, {
    jsonData: adminList,
  });
});

module.exports = {
  createAdmin,
  loginAdmin,
  getAdmin,
};
