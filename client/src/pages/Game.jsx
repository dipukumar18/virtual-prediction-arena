import { useEffect, useState } from "react";

import GameHeader from "../components/GameHeader";
import BigSmall from "../components/BigSmall";
import NumberGrid from "../components/NumberGrid";
import BetModal from "../components/BetModal";
import ResultHistory from "../components/ResultHistory";
import BetHistory from "../components/BetHistory";

import API from "../services/api";
import socket from "../services/socket";



function Game() {

  const [activeTab, setActiveTab] = useState("results");
  const [wallet, setWallet] = useState(0);
  const [period, setPeriod] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [endTime, setEndTime] = useState("");

  const [selected, setSelected] = useState("");
  const [open, setOpen] = useState(false);
  const [betAmount, setBetAmount] = useState(100);

  // First Load
  useEffect(() => {

    fetchGame();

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

      fetchWallet();

    });

    socket.on("resultDeclared", (data) => {

      console.log("Result", data);

      fetchWallet();

    });

    return () => {

      socket.off("connect");
      socket.off("newRound");
      socket.off("resultDeclared");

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

      const profile = await API.get("/user/profile", {

        headers: {

          Authorization: `Bearer ${token}`,

        },

      });

      setWallet(profile.data.user.wallet);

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

      <div className="max-w-7xl mx-auto px-5 py-8">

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