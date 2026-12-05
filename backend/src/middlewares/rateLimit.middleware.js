import rateLimit from "express-rate-limit";
import ApiError from "../utils/ApiError.js";

const make = ({ windowMs, limit, message, ...rest }) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    handler: (req, res, next) => next(new ApiError(429, message)),
    ...rest,
  });

export const coverLetterGeneratorLimit = make({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: "Too many requests. Try again in 15 min.",
});

export const apiLimiter = make({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  message: "Too many requests. Slow down.",
});
