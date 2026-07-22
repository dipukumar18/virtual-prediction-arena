import { useEffect, useState } from "react";
import API from "../services/api";
import socket from "../services/socket";

function ResultHistory() {

  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await API.get(
        "/game/result-history",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setHistory(res.data.history);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchHistory();

  }, []);

  useEffect(() => {

    socket.on("resultDeclared", () => {

      fetchHistory();

    });

    return () => {

      socket.off("resultDeclared");

    };

  }, []);
    return (

    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">

      <h2 className="text-2xl font-bold text-white">

        Result History

      </h2>

      <div className="mt-6 overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="text-slate-400 border-b border-slate-700">

              <th className="text-left py-3">Period</th>

              <th className="text-center py-3">Number</th>

              <th className="text-center py-3">Size</th>

            </tr>

          </thead>

          <tbody>

            {history.length === 0 ? (

              <tr>

                <td
                  colSpan="3"
                  className="text-center py-8 text-slate-500"
                >

                  No Result Found

                </td>

              </tr>

            ) : (

              history.map((item) => (

                <tr
                  key={item._id}
                  className="border-b border-slate-800 hover:bg-slate-800/50"
                >

                  <td className="py-4">

                    {item.roundId}

                  </td>

                  <td className="text-center py-4">

                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full font-bold text-white ${
                        item.result >= 5
                          ? "bg-green-600"
                          : "bg-blue-600"
                      }`}
                    >

                      {item.result}

                    </span>

                  </td>

                  <td className="text-center py-4">

                    <span
                      className={`font-bold ${
                        item.bigSmall === "Big"
                          ? "text-green-400"
                          : "text-blue-400"
                      }`}
                    >

                      {item.bigSmall}

                    </span>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>
              </div>


  );

}

export default ResultHistory;