import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    referralCode: "",
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !form.fullName ||
      !form.mobile ||
      !form.password ||
      !form.confirmPassword
    ) {

      return alert("Please fill all required fields");

    }

    if (form.mobile.length !== 10) {

      return alert("Mobile number must be 10 digits");

    }

    if (form.password.length < 6) {

      return alert("Password must be at least 6 characters");

    }

    if (form.password !== form.confirmPassword) {

      return alert("Passwords do not match");

    }

    try {

      setLoading(true);

      const res = await API.post("/auth/register", {
        fullName: form.fullName,
        mobile: form.mobile,
        password: form.password,
        referralCode: form.referralCode,
      });

      alert(res.data.message);

      navigate("/login");

    } catch (error) {

      alert(error.response?.data?.message || "Registration Failed");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-5">

      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-8">

        <h1 className="text-4xl font-bold text-center text-white">
          Create Account
        </h1>

        <p className="text-center text-slate-400 mt-2">
          Join Virtual Prediction Arena
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleChange}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white outline-none focus:border-violet-500"
          />

          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            value={form.mobile}
            onChange={handleChange}
            maxLength={10}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white outline-none focus:border-violet-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white outline-none focus:border-violet-500"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white outline-none focus:border-violet-500"
          />

          <input
            type="text"
            name="referralCode"
            placeholder="Referral Code (Optional)"
            value={form.referralCode}
            onChange={handleChange}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white outline-none focus:border-violet-500"
          />

          <button
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-700 duration-300 py-4 rounded-xl text-lg font-bold text-white disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <p className="text-center text-slate-400 mt-8">

          Already have an account?

          <Link
            to="/login"
            className="text-violet-500 ml-2"
          >
            Login
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Register;