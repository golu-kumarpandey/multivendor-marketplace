module.exports = (err, req, res, next) => {
  let message = err.message || "Something went wrong";

  const dbErrors = [
    "SequelizeValidationError",
    "SequelizeUniqueConstraintError",
    "SequelizeDatabaseError",
    "SequelizeConnectionError",
  ];

  if (dbErrors.includes(err.name)) {
    message = err.errors?.[0]?.message || message;
  }

  const statusCode = err.statusCode ||
    (err.name === "SequelizeUniqueConstraintError" ? 409 : 400);

  res.status(statusCode).json({
    status: false,
    errorMessage: message,
  });
};
