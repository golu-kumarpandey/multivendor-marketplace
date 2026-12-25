const express = require("express");
const {
  createAdmin,
  loginAdmin,
  getAdmin,
} = require("../controller/adminController");
const route = express.Router();
const authMiddleWare = require("../middleware/authMiddleware");
const requireRole = require("../middleware/requireRole");

route.post("/create-admin", createAdmin);
route.post("/login-admin", loginAdmin);
route.get("/get-admin", authMiddleWare, requireRole("admin"), getAdmin);

module.exports = route;
