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

export const updateProfile = async (profileData) => {
  const token = localStorage.getItem("token");
  const res = await API.put("/user/profile", profileData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getPreferences = async () => {
  const token = localStorage.getItem("token");
  const res = await API.get("/user/preferences", { headers: { Authorization: `Bearer ${token}` } });
  return res.data.preferences;
};

export const updatePreferences = async (preferences) => {
  const token = localStorage.getItem("token");
  const res = await API.put("/user/preferences", preferences, { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
};

export const getActivity = async () => {
  const token = localStorage.getItem("token");
  const res = await API.get("/user/activity", { headers: { Authorization: `Bearer ${token}` } });
  return res.data.activity;
};
