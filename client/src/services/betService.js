import API from "./api";

export const placeBet = async (betData) => {

  const token = localStorage.getItem("token");

  const res = await API.post("/bet/place", betData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

export const getBetHistory = async () => {

  const token = localStorage.getItem("token");

  const res = await API.get("/bet/history", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};