function WalletCard({
  wallet,
  totalWin,
  totalLoss,
  totalBet,
}) {
  return (
    <section className="mt-8">

      <div className="grid gap-6 lg:grid-cols-4 md:grid-cols-2">

        {/* Wallet */}

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">

          <p className="text-slate-400 text-sm">
            Wallet Balance
          </p>

          <h2 className="mt-3 text-4xl font-bold text-yellow-400">
            ₹{wallet}
          </h2>

        </div>

        {/* Win */}

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">

          <p className="text-slate-400 text-sm">
            Total Winning
          </p>

          <h2 className="mt-3 text-4xl font-bold text-green-400">
            ₹{totalWin}
          </h2>

        </div>

        {/* Loss */}

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">

          <p className="text-slate-400 text-sm">
            Total Loss
          </p>

          <h2 className="mt-3 text-4xl font-bold text-red-400">
            ₹{totalLoss}
          </h2>

        </div>

        {/* Bets */}

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">

          <p className="text-slate-400 text-sm">
            Total Bets
          </p>

          <h2 className="mt-3 text-4xl font-bold text-blue-400">
            {totalBet}
          </h2>

        </div>

      </div>

    </section>
  );
}

export default WalletCard;