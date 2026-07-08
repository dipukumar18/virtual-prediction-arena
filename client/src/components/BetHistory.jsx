function BetHistory() {
  const bets = [
    {
      period: "20260705001",
      selection: "BIG",
      amount: 100,
      status: "Won",
    },
    {
      period: "20260705002",
      selection: "7",
      amount: 500,
      status: "Lost",
    },
    {
      period: "20260705003",
      selection: "SMALL",
      amount: 200,
      status: "Pending",
    },
    {
      period: "20260705004",
      selection: "2",
      amount: 1000,
      status: "Won",
    },
    {
      period: "20260705005",
      selection: "BIG",
      amount: 50,
      status: "Lost",
    },
  ];

  return (
    <section className="mt-8">

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">

        <h2 className="text-2xl font-bold text-white mb-6">
          My Bet History
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-slate-700">

                <th className="text-left py-4 text-slate-400">
                  Period
                </th>

                <th className="text-center py-4 text-slate-400">
                  Selection
                </th>

                <th className="text-center py-4 text-slate-400">
                  Amount
                </th>

                <th className="text-right py-4 text-slate-400">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {bets.map((bet) => (

                <tr
                  key={bet.period}
                  className="border-b border-slate-800 hover:bg-slate-800 duration-300"
                >

                  <td className="py-5">
                    {bet.period}
                  </td>

                  <td className="text-center font-bold text-violet-400">
                    {bet.selection}
                  </td>

                  <td className="text-center text-yellow-400 font-bold">
                    ₹{bet.amount}
                  </td>

                  <td className="text-right">

                    <span
                      className={`px-4 py-2 rounded-full text-sm font-bold
                      ${
                        bet.status === "Won"
                          ? "bg-green-600"
                          : bet.status === "Lost"
                          ? "bg-red-600"
                          : "bg-yellow-500 text-black"
                      }`}
                    >
                      {bet.status}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

export default BetHistory;