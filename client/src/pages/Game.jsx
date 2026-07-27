import { useEffect, useState } from "react";

import GameHeader from "../components/GameHeader";
import BigSmall from "../components/BigSmall";
import NumberGrid from "../components/NumberGrid";
import ColorBet from "../components/ColorBet";
import BetModal from "../components/BetModal";
import ResultHistory from "../components/ResultHistory";
import BetHistory from "../components/BetHistory";
import WinnerPopup from "../components/WinnerPopup";

import API from "../services/api";
import socket from "../services/socket";
import { connectSocket } from "../services/socket";



function Game() {

  const [activeTab, setActiveTab] = useState("results");
  const [wallet, setWallet] = useState(0);
  const [period, setPeriod] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [endTime, setEndTime] = useState("");

  const [selected, setSelected] = useState("");
  const [open, setOpen] = useState(false);
  const [betAmount, setBetAmount] = useState(100);
  const [winner, setWinner] = useState(null);
  const [revealedResult, setRevealedResult] = useState(null);

  // First Load
  useEffect(() => {

    fetchGame();
    connectSocket();

  }, []);

  // Socket Events
  useEffect(() => {

    socket.on("connect", () => {

      console.log("🟢 Socket Connected");

    });

    socket.on("newRound", (data) => {

      console.log("New Round", data);

      setPeriod(data.roundId);
      setEndTime(data.endTime);

    });

    socket.on("walletUpdated", (data) => setWallet(data.wallet));

    socket.on("winner", (data) => {
      setWallet(data.wallet);
      setWinner(data);
    });

    socket.on("resultDeclared", (data) => {

      console.log("Result", data);

      setRevealedResult(data);
      window.setTimeout(() => setRevealedResult(null), 4200);

    });

    return () => {

      socket.off("connect");
      socket.off("newRound");
      socket.off("resultDeclared");
      socket.off("walletUpdated");
      socket.off("winner");

    };

  }, []);

  // Countdown
  useEffect(() => {

    if (!endTime) return;

    const interval = setInterval(() => {

      const remain = Math.max(
        0,
        Math.ceil(
          (new Date(endTime).getTime() - Date.now()) / 1000
        )
      );

      setSeconds(remain);

    }, 1000);

    return () => clearInterval(interval);

  }, [endTime]);

  // Wallet
  const fetchWallet = async () => {

    try {

      const token = localStorage.getItem("token");

      const profile = await API.get("/wallet", {

        headers: {

          Authorization: `Bearer ${token}`,

        },

      });

      setWallet(profile.data.wallet);

    } catch (err) {

      console.log(err);

    }

  };

  // Game
  const fetchGame = async () => {

    try {

      const token = localStorage.getItem("token");

      await fetchWallet();

      const res = await API.get("/game/current-round", {

        headers: {

          Authorization: `Bearer ${token}`,

        },

      });

      setPeriod(res.data.round.roundId);
      setSeconds(res.data.remainingSeconds);
      setEndTime(res.data.endTime);

    } catch (err) {

      console.log(err);

    }

  };

  const minute = String(
    Math.floor(seconds / 60)
  ).padStart(2, "0");

  const second = String(
    seconds % 60
  ).padStart(2, "0");

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      {revealedResult && (
        <div className="fixed inset-x-4 top-24 z-40 mx-auto max-w-md animate-[bounce_0.8s_ease-out] rounded-2xl border border-violet-400 bg-slate-900 p-5 text-center shadow-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Result declared · {revealedResult.roundId}</p>
          <div className="mx-auto mt-3 flex h-20 w-20 items-center justify-center rounded-full bg-violet-600 text-5xl font-black">{revealedResult.number}</div>
          <p className="mt-2 font-bold text-violet-300">{revealedResult.bigSmall}</p>
        </div>
      )}

      <WinnerPopup winner={winner} onClose={() => setWinner(null)} />

      <div className="mx-auto max-w-xl px-4 py-5">

        <div className="mb-4 flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-400">Wingo · 1 minute</p><h1 className="mt-1 text-xl font-black">Prediction Arena</h1></div><div className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">● Live</div></div>

        <GameHeader
          wallet={wallet}
          period={period}
          minute={minute}
          second={second}
        />

        <BigSmall
          selected={selected}
          setSelected={setSelected}
          setOpen={setOpen}
          seconds={seconds}
        />

        <ColorBet
          selected={selected}
          setSelected={setSelected}
          setOpen={setOpen}
          seconds={seconds}
        />

        <NumberGrid
          selected={selected}
          setSelected={setSelected}
          setOpen={setOpen}
          seconds={seconds}
        />

       <BetModal
  open={open}
  setOpen={setOpen}
  selected={selected}
  betAmount={betAmount}
  setBetAmount={setBetAmount}
  wallet={wallet}
  fetchGame={fetchGame}
  seconds={seconds}
/>
        <div className="mt-8">

  <div className="flex bg-slate-900 rounded-2xl p-2">

    <button
      onClick={() => setActiveTab("results")}
     className={`flex-1 py-3 rounded-xl font-bold duration-300 cursor-pointer ${
  activeTab === "results"
    ? "bg-violet-600 text-white"
    : "text-slate-400"
}`}
    >
      Results
    </button>

    <button
      onClick={() => setActiveTab("bets")}
      className={`flex-1 py-3 rounded-xl font-bold duration-300 cursor-pointer ${
  activeTab === "bets"
    ? "bg-violet-600 text-white"
    : "text-slate-400"
}`}
    >
      My Bets
    </button>

  </div>

  <div className="mt-6">

    {activeTab === "results"
      ? <ResultHistory />
      : <BetHistory />}

  </div>

</div>

        </div>

      </div>

    

  );

}

export default Game;
