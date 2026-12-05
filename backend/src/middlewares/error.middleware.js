import ApiError from "../utils/ApiError.js";

export const notFound = (req, _res, next) =>
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));

export const errorHandler = (err, _req, res, next) => {
  if (res.headersSent) return next(err);

  const isProd = process.env.NODE_ENV === "production";

  let statusCode = err.statusCode ?? err.status ?? 500;
  let message = err.message || "Internal server error";
  let errors = Array.isArray(err.errors) ? err.errors : [];

  if (err.name === "MulterError") {
    statusCode = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    message =
      err.code === "LIMIT_FILE_SIZE" ? "PDF must not exceed 3 MB" : err.message;
  } else if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Malformed JSON in request body";
  }

  if (statusCode >= 500) {
    console.error(err);
    if (isProd) message = "Internal server error";
  }

  res.status(statusCode).json({
    statusCode,
    data: null,
    message,
    success: false,
    errors,
    ...(!isProd && statusCode >= 500 && { stack: err.stack }),
  });
};
