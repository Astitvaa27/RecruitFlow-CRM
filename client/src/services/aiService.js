import API from "../api/axios";

export const analyzeResume = async (resumeText) => {
  const res = await API.post("/analyzeResume", {
    resumeText,
  });

  return res.data;
};