import { useEffect, useState } from "react";

import GameHeader from "../components/GameHeader";
import WalletCard from "../components/WalletCard";
import BigSmall from "../components/BigSmall";
import NumberGrid from "../components/NumberGrid";
import BetModal from "../components/BetModal";
import ResultHistory from "../components/ResultHistory";
import BetHistory from "../components/BetHistory";

function Game() {

  const [wallet] = useState(5000);
  const [totalWin] = useState(2500);
  const [totalLoss] = useState(800);
  const [totalBet] = useState(18);

  const [selected, setSelected] = useState("");
  const [open, setOpen] = useState(false);

  const [betAmount, setBetAmount] = useState(100);

  const [seconds, setSeconds] = useState(60);

  const [period, setPeriod] = useState(20260705001);

  useEffect(() => {

    const timer = setInterval(() => {

      setSeconds((prev)=>{

        if(prev===1){

          setPeriod((old)=>old+1);

          return 60;

        }

        return prev-1;

      });

    },1000);

    return ()=>clearInterval(timer);

  },[]);

  const minute = String(
    Math.floor(seconds/60)
  ).padStart(2,"0");

  const second = String(
    seconds%60
  ).padStart(2,"0");

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-5 py-8">

        <GameHeader

          wallet={wallet}

          period={period}

          minute={minute}

          second={second}

        />

        <WalletCard

          wallet={wallet}

          totalWin={totalWin}

          totalLoss={totalLoss}

          totalBet={totalBet}

        />

        <BigSmall

          selected={selected}

          setSelected={setSelected}

          setOpen={setOpen}

        />

        <NumberGrid

          selected={selected}

          setSelected={setSelected}

          setOpen={setOpen}

        />

        <BetModal

          open={open}

          setOpen={setOpen}

          selected={selected}

          betAmount={betAmount}

          setBetAmount={setBetAmount}

        />

        <div className="grid lg:grid-cols-2 gap-8 mt-8">

                      <ResultHistory />

          <BetHistory />

        </div>

      </div>

    </div>

  );

}

export default Game;