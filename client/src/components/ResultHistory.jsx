function ResultHistory() {
  const results = [
    {
      period: "20260705001",
      number: 8,
      prediction: "BIG",
      time: "10:30 PM",
    },
    {
      period: "20260705002",
      number: 3,
      prediction: "SMALL",
      time: "10:31 PM",
    },
    {
      period: "20260705003",
      number: 0,
      prediction: "BIG",
      time: "10:32 PM",
    },
    {
      period: "20260705004",
      number: 6,
      prediction: "SMALL",
      time: "10:33 PM",
    },
    {
      period: "20260705005",
      number: 5,
      prediction: "BIG",
      time: "10:34 PM",
    },
  ];

  return (
    <section className="mt-8">

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">

        <h2 className="text-2xl font-bold text-white mb-6">
          Recent Results
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-slate-700">

                <th className="text-left py-4 text-slate-400">
                  Period
                </th>

                <th className="text-center py-4 text-slate-400">
                  Number
                </th>

                <th className="text-center py-4 text-slate-400">
                  Result
                </th>

                <th className="text-right py-4 text-slate-400">
                  Time
                </th>

              </tr>

            </thead>

            <tbody>

              {results.map((item) => (

                <tr
                  key={item.period}
                  className="border-b border-slate-800 hover:bg-slate-800 duration-300"
                >

                  <td className="py-5">
                    {item.period}
                  </td>

                  <td className="text-center">

                    <span className="bg-violet-600 w-10 h-10 rounded-full inline-flex items-center justify-center font-bold">
                      {item.number}
                    </span>

                  </td>

                  <td className="text-center">

                    <span
                      className={`px-4 py-2 rounded-full text-sm font-bold ${
                        item.prediction === "BIG"
                          ? "bg-green-600"
                          : "bg-red-600"
                      }`}
                    >
                      {item.prediction}
                    </span>

                  </td>

                  <td className="text-right text-slate-400">
                    {item.time}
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

export default ResultHistory;