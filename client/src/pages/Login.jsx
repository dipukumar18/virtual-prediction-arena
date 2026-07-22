import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    mobile: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!formData.mobile || !formData.password) {

      return alert("Please fill all fields");

    }

    if (formData.mobile.length !== 10) {

      return alert("Enter Valid Mobile Number");

    }

    try {

      setLoading(true);

      const data = await loginUser(formData);

localStorage.setItem("token", data.token);

localStorage.setItem(
  "user",
  JSON.stringify(data.user)
);

alert("Login Successful ✅");

// Role Based Redirect
if (data.user.role === "admin") {

  navigate("/admin");

} else {

  navigate("/game");

}

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
          "Login Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-5">

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">

        <h1 className="text-4xl font-bold text-center text-white">
          Welcome Back
        </h1>

        <p className="text-center text-slate-400 mt-2">
          Login to Virtual Prediction Arena
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          <input
            type="text"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            placeholder="Mobile Number"
            maxLength={10}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white outline-none focus:border-violet-500"
          />

          <div className="relative">

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-4 text-white outline-none focus:border-violet-500"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-4 top-4 text-slate-400"
            >
              {showPassword
                ? "Hide"
                : "Show"}
            </button>

          </div>

          <div className="flex justify-end">

            <Link
              to="/forgot-password"
              className="text-sm text-violet-400 hover:text-violet-300"
            >
              Forgot Password?
            </Link>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-700 duration-300 py-4 rounded-xl text-lg font-bold text-white disabled:opacity-50"
          >
            {loading
              ? "Logging In..."
              : "Login"}
          </button>

        </form>

        <p className="text-center text-slate-400 mt-8">

          Don't have an account?

          <Link
            to="/register"
            className="text-violet-500 ml-2"
          >
            Register
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;