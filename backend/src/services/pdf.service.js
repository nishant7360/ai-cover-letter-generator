import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import ApiError from "../utils/ApiError.js";

export const extractPdfText = async (buffer) => {
  if (!buffer || !buffer.length) {
    throw new ApiError(400, "PDF file is required");
  }

  let loadingTask;

  try {
    const data = new Uint8Array(buffer);

    loadingTask = pdfjs.getDocument({ data });

    const pdf = await loadingTask.promise;

    let text = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();

      const pageText = content.items
        .map((item) => (item.str ?? "") + (item.hasEOL ? "\n" : " "))
        .join("");

      text += pageText + "\n";
    }

    if (!text.trim()) {
      throw new ApiError(422, "PDF contains no extractable text");
    }

    return text.trim();
  } catch (err) {
    if (err instanceof ApiError) throw err;

    throw new ApiError(422, "Unable to read PDF file");
  } finally {
    if (loadingTask) await loadingTask.destroy();
  }
};
