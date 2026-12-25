const setCookies = (res, token) => {
  res.cookie("accessToken", token, {
    httponly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};
module.exports = setCookies;
