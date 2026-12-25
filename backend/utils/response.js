const successResponse = (res, statusCode, data) => {
  res.status(statusCode).json({
    status: true,
    ...data,
  });
};

module.exports = successResponse;
