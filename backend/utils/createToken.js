const jwt = require("jsonwebtoken");
const createToken = (payload) => {
  if (!payload) throw new Error("invalid token details");
  const token = jwt.sign(payload, process.env.SECRET_KEY);
  return token;
};

module.exports = createToken;
