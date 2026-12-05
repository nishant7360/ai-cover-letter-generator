import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { extractPdfText } from "../services/pdf.service.js";
import { coverLetterGenerator } from "../services/ai.service.js";

export const generateCoverLetter = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "Resume in PDF required");
  }

  if (typeof req.body?.jdText !== "string" || !req.body.jdText.trim()) {
    throw new ApiError(400, "Job description required");
  }

  const jdText = req.body.jdText.trim();

  const resumeText = await extractPdfText(req.file.buffer);

  const response = await coverLetterGenerator(resumeText, jdText);

  return res.status(200).json({
    success: true,
    data: response,
  });
});
