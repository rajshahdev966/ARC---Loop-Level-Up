class ApiError extends Error {
  constructor(statusCode, message = "Something went wrong", errors = [], code = "API_ERROR") {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.errors = Array.isArray(errors) ? errors : [];
    this.success = false;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export default ApiError;
