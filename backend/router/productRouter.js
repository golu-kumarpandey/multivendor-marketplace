const express = require("express");
const authMiddleWare = require("../middleware/authMiddleware");
const requireSellerStatus = require("../middleware/requireSellerStatus");
const {
  createProduct,
  getProducts,
  getProduct,
  productUpdate,
  productImageUpdate,
} = require("../controller/dashboard/productController");

const route = express.Router();

route.post(
  "/create-product",
  authMiddleWare,
  requireSellerStatus("active"),
  createProduct,
);
route.get("/products-get", authMiddleWare, getProducts);
route.get("/product-get/:productId", authMiddleWare, getProduct);
route.post("/product-update", authMiddleWare, productUpdate);
route.post("/product-image-update", authMiddleWare, productImageUpdate);

module.exports = route;
