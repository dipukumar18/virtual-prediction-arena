import API from "./api";

export const getBankDetails = async () => {

  const token = localStorage.getItem("token");

  const res = await API.get("/bank/me", {

    headers: {

      Authorization: `Bearer ${token}`,

    },

  });

  return res.data;

};

export const addBankDetails = async (bankData) => {

  const token = localStorage.getItem("token");

  const res = await API.post(

    "/bank/add",

    bankData,

    {

      headers: {

        Authorization: `Bearer ${token}`,

      },

    }

  );

  return res.data;

};