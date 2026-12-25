const express = require("express");
const route = express.Router();
const authMiddleWare = require("../middleware/authMiddleware");
const { getUser } = require("../controller/loginUserController");

route.get("/get-user", authMiddleWare, getUser);

module.exports = route;
