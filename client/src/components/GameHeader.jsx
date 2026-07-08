function GameHeader({ period, minute, second, wallet }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">

      <div className="flex flex-col lg:flex-row justify-between items-center gap-6">

        <div>

          <h1 className="text-3xl font-bold text-white">
            Virtual Prediction Arena
          </h1>

          <p className="text-slate-400 mt-2">
            Period Number
          </p>

          <h2 className="text-violet-500 text-2xl font-bold">
            {period}
          </h2>

        </div>

        <div className="text-center">

          <p className="text-slate-400">
            Time Remaining
          </p>

          <h1 className="text-6xl font-bold text-green-400 mt-2">
            {minute}:{second}
          </h1>

        </div>

        <div className="bg-slate-800 rounded-2xl px-8 py-5 min-w-[220px]">

          <p className="text-slate-400">
            Wallet Balance
          </p>

          <h2 className="text-4xl font-bold text-yellow-400 mt-2">
            ₹{wallet}
          </h2>

        </div>

      </div>

    </div>
  );
}

export default GameHeader;