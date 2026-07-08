import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 flex flex-col lg:flex-row justify-between items-center">

          <div>

            <h1 className="text-4xl font-bold">
              Welcome 👋
            </h1>

            <p className="text-slate-400 mt-2">
              Virtual Prediction Arena Dashboard
            </p>

          </div>

          <div className="mt-6 lg:mt-0">

            <div className="bg-violet-600 px-8 py-4 rounded-2xl text-center">

              <p className="text-sm">
                Wallet Balance
              </p>

              <h2 className="text-3xl font-bold">
                ₹5000
              </h2>

            </div>

          </div>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

          <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">

            <p className="text-slate-400">
              Today's Profit
            </p>

            <h2 className="text-4xl text-green-400 font-bold mt-3">
              ₹1200
            </h2>

          </div>

          <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">

            <p className="text-slate-400">
              Today's Loss
            </p>

            <h2 className="text-4xl text-red-400 font-bold mt-3">
              ₹300
            </h2>

          </div>

          <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">

            <p className="text-slate-400">
              Total Bets
            </p>

            <h2 className="text-4xl text-blue-400 font-bold mt-3">
              52
            </h2>

          </div>

          <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">

            <p className="text-slate-400">
              Winning Rate
            </p>

            <h2 className="text-4xl text-yellow-400 font-bold mt-3">
              68%
            </h2>

          </div>

        </div>

        {/* Buttons */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

          <Link
            to="/game"
            className="bg-violet-600 rounded-2xl text-center py-6 font-bold hover:bg-violet-700 duration-300"
          >
            🎮 Play Game
          </Link>

          <Link
            to="/wallet"
            className="bg-green-600 rounded-2xl text-center py-6 font-bold hover:bg-green-700 duration-300"
          >
            💰 Wallet
          </Link>

          <Link
            to="/history"
            className="bg-blue-600 rounded-2xl text-center py-6 font-bold hover:bg-blue-700 duration-300"
          >
            📜 History
          </Link>

          <Link
            to="/leaderboard"
            className="bg-orange-500 rounded-2xl text-center py-6 font-bold hover:bg-orange-600 duration-300"
          >
            🏆 Leaderboard
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;