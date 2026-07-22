import { useEffect, useState } from "react";
import { getProfile } from "../services/userService";
import { Link } from "react-router-dom";

function Profile() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const fetchProfile = async () => {

      try {

        const data = await getProfile();

        setUser(data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchProfile();

  }, []);

  if (!user) {

    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        Loading...
      </div>
    );

  }

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      <div className="max-w-3xl mx-auto px-5 py-8">

        <h1 className="text-4xl font-bold mb-8">
          My Profile
        </h1>

        {/* Profile Card */}

        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6">

          <div className="flex items-center gap-5">

            <div className="w-20 h-20 rounded-full bg-violet-600 flex items-center justify-center text-3xl font-bold">

              {user.fullName.charAt(0).toUpperCase()}

            </div>

            <div>

              <h2 className="text-2xl font-bold">
                {user.fullName}
              </h2>

              <p className="text-slate-400">
                {user.mobile}
              </p>

            </div>

          </div>

        </div>

        {/* Wallet */}

        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 mt-6">

          <p className="text-slate-400">
            Wallet Balance
          </p>

          <h2 className="text-4xl font-bold text-green-400 mt-2">
            ₹{user.wallet}
          </h2>

          <div className="grid grid-cols-2 gap-4 mt-6">

            <button className="bg-green-600 hover:bg-green-700 rounded-xl py-4 font-bold cursor-pointer">
              Recharge
            </button>

            <button className="bg-red-600 hover:bg-red-700 rounded-xl py-4 font-bold cursor-pointer">
              Withdraw
            </button>

          </div>

        </div>

        {/* Referral */}

        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 mt-6">

          <p className="text-slate-400">
            Referral Code
          </p>

          <div className="flex justify-between items-center mt-3">

            <h2 className="text-2xl font-bold">
              {user.referralCode || "Not Generated"}
            </h2>

            <button className="bg-violet-600 hover:bg-violet-700 px-5 py-2 rounded-lg cursor-pointer">
              Copy
            </button>

          </div>

        </div>

        {/* Bank */}

        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 mt-6">

          <h2 className="text-xl font-bold">
            Bank & UPI
          </h2>

          <p className="text-slate-400 mt-3">
            No Bank Details Added
          </p>

          <Link to="/bank" className="block w-full mt-5 bg-violet-600 hover:bg-violet-700 rounded-xl py-4 font-bold text-center cursor-pointer" > Add Bank Details </Link>

        </div>

        {/* History */}

        <div className="bg-slate-900 rounded-3xl border border-slate-800 mt-6">

          <button className="w-full text-left px-6 py-5 border-b border-slate-800 hover:bg-slate-800 cursor-pointer">
            Recharge History
          </button>

          <button className="w-full text-left px-6 py-5 hover:bg-slate-800 cursor-pointer">
            Withdraw History
          </button>

        </div>

        {/* Support */}

        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 mt-6">

          <button className="w-full bg-slate-800 hover:bg-slate-700 rounded-xl py-4 font-bold cursor-pointer">
            Help & Support
          </button>

        </div>

        {/* Logout */}

        <button className="w-full bg-red-600 hover:bg-red-700 rounded-2xl py-5 text-xl font-bold mt-10 cursor-pointer">
          Logout
        </button>

      </div>

    </div>

  );

}

export default Profile;