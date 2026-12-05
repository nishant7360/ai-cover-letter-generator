import express from "express";
import upload from "../middlewares/multer.middleware.js";
import { generateCoverLetter } from "../controller/coverLetter.controller.js";
import { coverLetterGeneratorLimit } from "../middlewares/rateLimit.middleware.js";

const router = express.Router();

router.post(
  "/cover-letter",
  coverLetterGeneratorLimit,
  upload.single("resume"),
  generateCoverLetter,
);

export default router;
