import API from "./api";

export const getProfile = async () => {

  const token = localStorage.getItem("token");

  const res = await API.get("/user/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data.user;

};