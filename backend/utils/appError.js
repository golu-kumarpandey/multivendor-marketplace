class AppError extends Error {
  constructor(message, code) {
    super(message);
    this.statusCode = code;
    this.isOperational = true;
  }
}

module.exports = AppError;
