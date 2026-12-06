import axios from "axios";

const BASE_URL = `${import.meta.env.VITE_API_URL}/letter`;

export const getAiCoverLetter = async (file, jdText) => {
  try {
    const formData = new FormData();

    formData.append("resume", file);
    formData.append("jdText", jdText);

    const response = await axios.post(`${BASE_URL}/cover-letter`, formData);

    return response.data.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message);
  }
};
