import axios from "axios";
import ApiError from "../utils/ApiError.js";

export const coverLetterGenerator = async (resumeText, jdText) => {
  try {
    const response = await axios.post(
      `${process.env.AI_SERVICE_URL}/generate`,
      {
        resume_text: resumeText,
        jd_text: jdText,
      },
      { timeout: 300000 },
    );

    return response.data.data;
  } catch (err) {
    if (err.code === "ECONNREFUSED") {
      throw new ApiError(503, "AI service is unavailable");
    }

    if (err.code === "ECONNABORTED" || err.code === "ETIMEDOUT") {
      throw new ApiError(504, "Cover letter generation timed out");
    }

    if (err.response?.status === 429) {
      throw new ApiError(429, "AI service is busy. Try again later");
    }

    console.error("AI service error:", err.message);

    throw new ApiError(502, "Failed to generate cover letter");
  }
};
