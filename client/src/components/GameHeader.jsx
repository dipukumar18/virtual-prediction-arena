function GameHeader({ period, minute, second, wallet }) {

  const formattedWallet = Number(wallet || 0).toLocaleString("en-IN");

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">

      <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

        {/* Left */}

        <div className="text-center lg:text-left">

          <h1 className="text-3xl font-bold text-white">
            Virtual Prediction Arena
          </h1>

          <p className="text-slate-400 mt-3">
            Current Period
          </p>

          <h2 className="text-2xl font-bold text-violet-500 tracking-wider">
            {period || "Loading..."}
          </h2>

        </div>

        {/* Center */}

        <div className="text-center">

          <p className="text-slate-400 mb-2">
            Time Remaining
          </p>

          <div className="bg-black rounded-2xl px-8 py-4 border border-slate-700">

            <h1 className="text-6xl font-extrabold text-green-400 tracking-widest">
              {minute}:{second}
            </h1>

          </div>

        </div>

        {/* Right */}

        <div className="bg-slate-800 rounded-2xl px-8 py-5 min-w-[220px] text-center">

          <p className="text-slate-400">
            Wallet Balance
          </p>

          <h2 className="text-4xl font-bold text-yellow-400 mt-2">
            ₹{formattedWallet}
          </h2>

        </div>

      </div>

    </div>
  );

}

export default GameHeader;