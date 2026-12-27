const Seller = require("../../modal/sellerModal");
const asyncHandler = require("express-async-handler");
const { Op } = require("sequelize");
const { formidable } = require("formidable");
const cloudinary = require("cloudinary").v2;
const successResponse = require("../../utils/response");
const AppError = require("../../utils/appError");

const isMatchPassword = require("../../utils/isMatchPassword");

const createToken = require("../../utils/createToken");
const setCookies = require("../../utils/setCookies");

const createSeller = asyncHandler(async (req, res) => {
  const { name, email, password, agree, isAgree, image, shopInfo } = req.body;
  console.log(name, email, password, agree, isAgree, "from backend");
  const normalizedEmail =
    typeof email === "string" ? email.trim().toLowerCase() : "";

  if (!name?.trim() || !normalizedEmail || !password) {
    throw new AppError("name, email and password are required", 400);
  }

  if (password.length < 6) {
    throw new AppError("password must be at least 6 characters", 400);
  }

  const existingSeller = await Seller.findOne({
    where: { email: normalizedEmail },
  });
  if (existingSeller) {
    return res.status(409).json({
      status: false,
      errorMessage: "This email is already registered as a seller",
    });
  }

  await Seller.create({
    name: name.trim(),
    email: normalizedEmail,
    password,
    isAgree: Boolean(isAgree ?? agree),
    role: "seller",
    status: "pending",
    payment: "inactive",
    image: image || "",
    shopInfo,
  });

  successResponse(res, 201, {
    message: "seller register successfully",
  });
});

const getSeller = asyncHandler(async (req, res) => {
  const { page, searchValue, perPage } = req.query;

  const parsedPage = Math.max(parseInt(page, 10) || 1, 1);
  const parsedPerPage = Math.max(parseInt(perPage, 10) || 5, 1);
  const skipPage = parsedPerPage * (parsedPage - 1);

  const where = { status: "active" };
  if (searchValue && String(searchValue).trim()) {
    const query = `%${String(searchValue).trim()}%`;
    where[Op.or] = [
      { name: { [Op.like]: query } },
      { email: { [Op.like]: query } },
    ];
  }

  const { count, rows } = await Seller.findAndCountAll({
    attributes: { exclude: ["password"] },
    where,
    limit: parsedPerPage,
    offset: skipPage,
    order: [["created_at", "DESC"]],
  });

  return res.status(200).json({
    status: true,
    sellers: rows,
    totalSeller: count,
  });
});

const loginSeller = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;
  const normalizedEmail =
    typeof email === "string" ? email.trim().toLowerCase() : "";

  if (!normalizedEmail) return next(new AppError("pls provide email", 400));
  const seller = await Seller.findOne({
    attributes: ["name", "id", "role", "password"],
    where: {
      email: normalizedEmail,
    },
    raw: true,
  });
  if (!seller) return next(new AppError("seller is not registred", 400));
  const matchPassword = await isMatchPassword(password, seller.password);
  if (!matchPassword) return next(new AppError("incorrect password", 400));
  const token = createToken({
    id: seller.id,
    name: seller.name,
    role: seller.role,
  });
  setCookies(res, token);

  // setCookies(res, token);
  successResponse(res, 200, {
    message: "login successfully",
    token: token,
  });
});

const logoutSeller = asyncHandler(async (req, res) => {
  res.clearCookie("accessToken");
});

const profile_image_upload = asyncHandler(async (req, res, next) => {
  const sellerId = req.id;
  const form = formidable({ multiples: true });
  const [, files] = await form.parse(req);

  const imageFile = Array.isArray(files.image) ? files.image[0] : files.image;
  if (!imageFile?.filepath) {
    return next(new AppError("Profile image is required", 400));
  }

  cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
    secure: true,
  });

  const result = await cloudinary.uploader.upload(imageFile.filepath, {
    folder: "profile",
  });

  if (!result?.url) {
    return next(new AppError("Image upload failed", 500));
  }

  const imageUrl = result.secure_url || result.url;
  const seller = await Seller.findByPk(sellerId, {
    attributes: { exclude: ["password"] },
  });

  if (!seller) {
    return next(new AppError("Seller not found", 404));
  }

  await seller.update({ image: imageUrl });

  return res.status(201).json({
    status: true,
    message: "Profile image uploaded successfully",
    userInfo: seller,
  });
});

const profile_info_add = asyncHandler(async (req, res, next) => {
  const { division, district, shopName, sub_district } = req.body;
  const sellerId = req.id;

  const seller = await Seller.findByPk(sellerId, {
    attributes: { exclude: ["password"] },
  });

  if (!seller) {
    return next(new AppError("Seller not found", 404));
  }

  await seller.update({
    shopInfo: {
      shopName: shopName ? String(shopName).trim() : "",
      division: division ? String(division).trim() : "",
      district: district ? String(district).trim() : "",
      sub_district: sub_district ? String(sub_district).trim() : "",
    },
  });

  return res.status(201).json({
    status: true,
    message: "Profile info added successfully",
    userInfo: seller,
  });
});

const request_seller_get = asyncHandler(async (req, res) => {
  const { page, searchValue, perPage } = req.query;

  const parsedPage = Math.max(parseInt(page, 10) || 1, 1);
  const parsedPerPage = Math.max(parseInt(perPage, 10) || 5, 1);
  const skipPage = parsedPerPage * (parsedPage - 1);

  const where = { status: { [Op.in]: ["pending", "deActive"] } };
  if (searchValue && String(searchValue).trim()) {
    const query = `%${String(searchValue).trim()}%`;
    where[Op.or] = [
      { name: { [Op.like]: query } },
      { email: { [Op.like]: query } },
    ];
  }

  const { count, rows } = await Seller.findAndCountAll({
    attributes: { exclude: ["password"] },
    where,
    limit: parsedPerPage,
    offset: skipPage,
    order: [["created_at", "DESC"]],
  });

  return res.status(200).json({
    status: true,
    sellers: rows,
    totalSeller: count,
  });
});

const get_seller = asyncHandler(async (req, res, next) => {
  const { sellerId } = req.params;

  const seller = await Seller.findByPk(sellerId, {
    attributes: { exclude: ["password"] },
  });

  if (!seller) {
    return next(new AppError("Seller not found", 404));
  }

  return res.status(200).json({
    status: true,
    seller,
  });
});

const seller_status_update = asyncHandler(async (req, res, next) => {
  const { sellerId, status } = req.body;

  if (!sellerId || !["active", "deActive", "pending"].includes(status)) {
    return next(
      new AppError("Valid sellerId and status (active/deActive) are required", 400),
    );
  }

  const seller = await Seller.findByPk(sellerId, {
    attributes: { exclude: ["password"] },
  });

  if (!seller) {
    return next(new AppError("Seller not found", 404));
  }

  await seller.update({ status });

  return res.status(200).json({
    status: true,
    seller,
    message: "Seller status updated successfully",
  });
});

module.exports = {
  createSeller,
  getSeller,
  loginSeller,
  logoutSeller,
  profile_image_upload,
  profile_info_add,
  request_seller_get,
  get_seller,
  seller_status_update,
};
