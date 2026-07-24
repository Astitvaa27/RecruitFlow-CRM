import API from "../api/axios";

export const getCandidates = async (
  search = "",
  stage = ""
) => {
  const res = await API.get("/candidates", {
    params: {
      search,
      stage,
    },
  });

  return res.data;
};

export const getCandidate = async (id) => {
  const res = await API.get(`/candidates/${id}`);
  return res.data;
};

export const createCandidate = async (candidate) => {
  const res = await API.post("/candidates", candidate);
  return res.data;
};

export const updateCandidate = async (id, candidate) => {
  const res = await API.put(`/candidates/${id}`, candidate);
  return res.data;
};

export const deleteCandidate = async (id) => {
  const res = await API.delete(`/candidates/${id}`);
  return res.data;
};