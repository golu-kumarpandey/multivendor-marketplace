const express = require("express");
const {
  createSeller,
  getSeller,
  loginSeller,
  profile_image_upload,
} = require("../controller/sellerController");
const route = express.Router();
const authMiddleWare = require("../middleware/authMiddleware");
const requireRole = require("../middleware/requireRole");
route.post("/create-seller", createSeller);
route.get("/get-seller", authMiddleWare, requireRole("admin"), getSeller);
route.post("/login-seller", loginSeller);
route.post("/profile-image-upload", authMiddleWare, profile_image_upload);

module.exports = route;
