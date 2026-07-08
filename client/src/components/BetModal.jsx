import { useContext } from "react";
import { GameContext } from "../context/GameContext";

function BetModal({
  open,
  setOpen,
  selected,
  betAmount,
  setBetAmount,
}) {

  const { placeBet } = useContext(GameContext);

  if (!open) return null;

  const amounts = [10, 50, 100, 500, 1000, 5000];

  const handleConfirm = () => {

    const success = placeBet({

      selection: selected,

      amount: betAmount,

    });

    if (success) {

      alert("Bet Placed Successfully");

      setOpen(false);

    }

  };

  return (

    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-[95%] max-w-md p-6">

        <h2 className="text-3xl font-bold text-center">
          Place Bet
        </h2>

        <div className="mt-8">

          <p className="text-slate-400">
            Selected
          </p>

          <h1 className="text-5xl font-bold text-violet-500 mt-2">
            {selected}
          </h1>

        </div>

        <div className="grid grid-cols-3 gap-4 mt-8">

          {amounts.map((amount)=>(

            <button

              key={amount}

              onClick={()=>setBetAmount(amount)}

              className={`rounded-xl py-4 font-bold transition

              ${
                betAmount===amount

                ? "bg-violet-600"

                : "bg-slate-800 hover:bg-slate-700"

              }`}

            >

              ₹{amount}

            </button>

          ))}

        </div>

        <button

          onClick={handleConfirm}

          className="w-full mt-8 bg-green-600 hover:bg-green-700 py-4 rounded-xl font-bold"

        >

          Confirm Bet

        </button>

        <button

          onClick={()=>setOpen(false)}

          className="w-full mt-3 bg-red-600 hover:bg-red-700 py-4 rounded-xl font-bold"

        >

          Cancel

        </button>

      </div>

    </div>

  );

}

export default BetModal;