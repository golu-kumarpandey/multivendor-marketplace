const bcrypt = require("bcrypt");
const asyncHandler = require("express-async-handler");

const isMatchPassword = async (password, hasPassword) => {
  const isMatch = await bcrypt.compare(password, hasPassword);
  return isMatch;
};

module.exports = isMatchPassword;
