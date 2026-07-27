import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import API from "../services/api";
import socket, { connectSocket } from "../services/socket";

function BetHistory() {

  const [bets, setBets] = useState([]);

  const previousResults = useRef({});

  useEffect(() => {

    const getHistory = async () => {

      try {

        const token = localStorage.getItem("token");

        const res = await API.get("/bet/history", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = res.data.bets;

        data.forEach((bet) => {

          const oldResult = previousResults.current[bet._id];

          if (oldResult === undefined) {

            previousResults.current[bet._id] = bet.result;

            return;

          }

          if (
            oldResult === "pending" &&
            bet.result !== "pending"
          ) {

            if (bet.result === "win") {

              toast.success(
                `🎉 Congratulations! You Won ₹${bet.winAmount}`
              );

            } else {

              toast.error(
                `😔 Better Luck Next Time`
              );

            }

          }

          previousResults.current[bet._id] = bet.result;

        });

        setBets(data);

      } catch (error) {

        console.log(error);

      }

    };

    getHistory();

    connectSocket();
    socket.on("resultDeclared", getHistory);
    socket.on("winner", getHistory);

    return () => {
      socket.off("resultDeclared", getHistory);
      socket.off("winner", getHistory);
    };

  }, []);

  return (

    <section className="mt-8">

      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">

        <h2 className="mb-6 text-2xl font-bold text-white">

          My Bet History

        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">
            <thead>

              <tr className="border-b border-slate-700">

                <th className="py-4 text-left text-slate-400">
                  Period
                </th>

                <th className="py-4 text-center text-slate-400">
                  Type
                </th>

                <th className="py-4 text-center text-slate-400">
                  Selection
                </th>

                <th className="py-4 text-center text-slate-400">
                  Bet
                </th>

                <th className="py-4 text-center text-slate-400">
                  Win
                </th>

                <th className="py-4 text-right text-slate-400">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {bets.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="py-10 text-center text-slate-400"
                  >
                    No Bets Found
                  </td>

                </tr>

              ) : (

                bets.map((bet) => (

                  <tr
                    key={bet._id}
                    className="border-b border-slate-800 transition hover:bg-slate-800"
                  >

                    <td className="py-5">
                      {bet.period}
                    </td>

                    <td className="text-center">

                      <span className="rounded-full bg-slate-800 px-3 py-1 text-sm">

                        {bet.betType === "number"
                          ? "Number"
                          : bet.betType}

                      </span>

                    </td>

                    <td className="text-center font-bold text-violet-400">

                      {bet.betValue}

                    </td>

                    <td className="text-center font-bold text-yellow-400">

                      ₹{bet.amount}

                    </td>

                    <td className="text-center font-bold text-green-400">

                      {bet.result === "win"
                        ? `₹${bet.winAmount || 0}`
                        : "--"}

                    </td>

                    <td className="text-right">
                                            <span
                        className={`rounded-full px-4 py-2 text-sm font-bold ${
                          bet.result === "win"
                            ? "bg-green-600 text-white"
                            : bet.result === "loss"
                            ? "bg-red-600 text-white"
                            : "bg-yellow-500 text-black"
                        }`}
                      >
                        {bet.result === "pending"
                          ? "Pending"
                          : bet.result === "win"
                          ? "Win"
                          : "Loss"}
                      </span>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </section>

  );

}

export default BetHistory;
