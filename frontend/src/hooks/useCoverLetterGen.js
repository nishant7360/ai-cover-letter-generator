import { useState } from "react";
import { getAiCoverLetter } from "../services/aiApi.js";

function useCoverLetterGen() {
  const [isLoading, setIsLoading] = useState(false);
  const [coverLetter, setCoverLetter] = useState(null);
  const [error, setError] = useState(null);

  async function generateCoverLetter(file, jdText) {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getAiCoverLetter(file, jdText);
      setCoverLetter(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }
  return { isLoading, coverLetter, error, generateCoverLetter };
}

export default useCoverLetterGen;
