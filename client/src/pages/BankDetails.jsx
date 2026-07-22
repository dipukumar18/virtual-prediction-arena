import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addBankDetails } from "../services/bankService";

function BankDetails() {

  const navigate = useNavigate();

  const [form, setForm] = useState({

    accountHolderName: "",

    bankName: "",

    accountNumber: "",

    ifscCode: "",

    upiId: "",

  });

  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]: e.target.value,

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await addBankDetails(form);

      alert(res.message);

      navigate("/profile");

    } catch (error) {

      alert(

        error.response?.data?.message ||

        "Something went wrong"

      );

    }

  };

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      <div className="max-w-xl mx-auto py-10 px-5">

        <h1 className="text-4xl font-bold mb-8">

          Add Bank Details

        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            type="text"
            name="accountHolderName"
            placeholder="Account Holder Name"
            onChange={handleChange}
            className="w-full rounded-xl bg-slate-900 p-4"
          />

          <input
            type="text"
            name="bankName"
            placeholder="Bank Name"
            onChange={handleChange}
            className="w-full rounded-xl bg-slate-900 p-4"
          />

          <input
            type="text"
            name="accountNumber"
            placeholder="Account Number"
            onChange={handleChange}
            className="w-full rounded-xl bg-slate-900 p-4"
          />

          <input
            type="text"
            name="ifscCode"
            placeholder="IFSC Code"
            onChange={handleChange}
            className="w-full rounded-xl bg-slate-900 p-4"
          />

          <input
            type="text"
            name="upiId"
            placeholder="UPI ID (Optional)"
            onChange={handleChange}
            className="w-full rounded-xl bg-slate-900 p-4"
          />

          <button
            className="w-full bg-violet-600 py-4 rounded-xl font-bold cursor-pointer"
          >
            Save Bank Details
          </button>

        </form>

      </div>

    </div>

  );

}

export default BankDetails;