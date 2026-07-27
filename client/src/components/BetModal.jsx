import { useEffect, useState } from "react";
import API from "../services/api";

function BetModal({
  open,
  setOpen,
  selected,
  betAmount,
  setBetAmount,
  wallet,
  fetchGame,
  seconds,
}) {

  const [loading, setLoading] = useState(false);

  const amounts = [
    2,
    5,
    10,
    20,
    50,
    100,
    500,
    1000,
  ];

  useEffect(() => {

    const lastAmount =
      localStorage.getItem("lastBetAmount");

    if (lastAmount) {

      setBetAmount(Number(lastAmount));

    }

  }, []);

  if (!open) return null;

  const handleQuickAmount = (amount) => {

    if (loading) return;

    setBetAmount(amount);

  };

  const handleMultiplier = (value) => {

    if (loading) return;

    const amount = Number(betAmount);

    if (!amount) return;

    setBetAmount(amount * value);

  };

  const handleMax = () => {

    if (loading) return;

    setBetAmount(wallet);

  };

  const handleConfirm = async () => {

    if (loading) return;

    if (seconds <= 5) {

      alert("Betting Closed");

      return;

    }

    if (Number(betAmount) < 2) {

      alert("Minimum Bet Amount is ₹2");

      return;

    }

    if (Number(betAmount) > wallet) {

      alert("Insufficient Wallet Balance");

      return;

    }

    try {

      setLoading(true);

      const token =
        localStorage.getItem("token");

      let betType = "";

      let betValue = "";

      if (!isNaN(Number(selected))) {

        betType = "number";

        betValue = String(selected);

      } else if (["Green", "Red", "Violet"].includes(selected)) {

        betType = "color";
        betValue = selected;

      } else {

        betType = "bigSmall";

        betValue =
          selected.toLowerCase() === "big"
            ? "Big"
            : "Small";

      }

      const res = await API.post(

        "/game/bet",

        {
          betType,
          betValue,
          amount: Number(betAmount),
        },

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }

      );

      localStorage.setItem(
        "lastBetAmount",
        betAmount
      );

      await fetchGame();

      alert(res.data.message);

      setOpen(false);

    }

    catch (error) {

      console.log(error);

      alert(

        error.response?.data?.message ||

        "Bet Failed"

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

      <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-6">

        <h2 className="text-center text-3xl font-bold text-white">

          Place Bet

        </h2>

        <div className="mt-6 rounded-2xl bg-slate-800 p-5">

          <p className="text-sm text-slate-400">

            Selected

          </p>

          <h1 className="mt-2 text-5xl font-bold text-violet-500">

            {selected}

          </h1>

        </div>
                <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-800 p-4">

          <span className="text-slate-400">

            Wallet Balance

          </span>

          <span className="text-2xl font-bold text-green-400">

            ₹{wallet}

          </span>

        </div>

        <div className="mt-6">

          <label className="text-slate-400">

            Bet Amount

          </label>

          <input
            type="number"
            min={2}
            value={betAmount}
            disabled={loading || seconds <= 5}
            onChange={(e) =>
              setBetAmount(Number(e.target.value))
            }
            className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-xl text-white outline-none focus:border-violet-500 disabled:opacity-60"
          />

          <p className="mt-2 text-sm text-slate-500">

            Minimum Bet ₹2

          </p>

        </div>

        <div className="mt-6 grid grid-cols-4 gap-3">

          {amounts.map((amount) => (

            <button
              key={amount}
              disabled={loading || seconds <= 5}
              onClick={() => handleQuickAmount(amount)}
              className={`rounded-xl py-3 font-bold transition disabled:opacity-50 disabled:cursor-not-allowed ${
                Number(betAmount) === amount
                  ? "bg-violet-600"
                  : "bg-slate-800 hover:bg-slate-700"
              }`}
            >

              ₹{amount}

            </button>

          ))}

        </div>

        <div className="mt-6 grid grid-cols-4 gap-3">

          <button
            disabled={loading || seconds <= 5}
            onClick={() => handleMultiplier(2)}
            className="rounded-xl bg-slate-800 py-3 font-bold hover:bg-slate-700 disabled:opacity-50"
          >

            ×2

          </button>

          <button
            disabled={loading || seconds <= 5}
            onClick={() => handleMultiplier(5)}
            className="rounded-xl bg-slate-800 py-3 font-bold hover:bg-slate-700 disabled:opacity-50"
          >

            ×5

          </button>

          <button
            disabled={loading || seconds <= 5}
            onClick={() => handleMultiplier(10)}
            className="rounded-xl bg-slate-800 py-3 font-bold hover:bg-slate-700 disabled:opacity-50"
          >

            ×10

          </button>

          <button
            disabled={loading || seconds <= 5}
            onClick={handleMax}
            className="rounded-xl bg-green-600 py-3 font-bold hover:bg-green-700 disabled:opacity-50"
          >

            MAX

          </button>

        </div>

        {seconds <= 5 && (

          <div className="mt-5 rounded-xl bg-red-600/20 border border-red-500 p-3 text-center">

            <p className="text-red-400 font-bold">

              Betting Closed

            </p>

          </div>

        )}
                <button
          onClick={handleConfirm}
          disabled={
            loading ||
            seconds <= 5 ||
            Number(betAmount) < 2 ||
            Number(betAmount) > wallet
          }
          className="mt-8 w-full rounded-xl bg-green-600 py-4 text-lg font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
        >

          {loading
            ? "Placing Bet..."
            : seconds <= 5
            ? "Betting Closed"
            : `Confirm Bet ₹${betAmount}`}

        </button>

        <button
          onClick={() => !loading && setOpen(false)}
          disabled={loading}
          className="mt-3 w-full rounded-xl bg-red-600 py-4 text-lg font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        >

          Cancel

        </button>

      </div>

    </div>

  );

}

export default BetModal;
