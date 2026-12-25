const express = require("express");
const authMiddleware = require("../../middleware/authMiddleware");
const {
  categoryAdd,
  getCategory,
} = require("../../controller/dashboard/categoryController");

const route = express.Router();

route.post("/category_add", authMiddleware, categoryAdd);
route.get("/category_get", authMiddleware, getCategory);

module.exports = route;
