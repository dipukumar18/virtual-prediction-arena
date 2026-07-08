import { createContext, useState } from "react";

export const GameContext = createContext();

function GameProvider({ children }) {

  const [wallet, setWallet] = useState(5000);

  const [betHistory, setBetHistory] = useState([]);

  const [resultHistory, setResultHistory] = useState([]);

  const [currentBet, setCurrentBet] = useState(null);

  const [period, setPeriod] = useState(20260705001);

  const [seconds, setSeconds] = useState(60);

  const placeBet = (bet) => {

    if(wallet < bet.amount){

      alert("Insufficient Balance");

      return false;

    }

    setWallet(prev => prev - bet.amount);

    setCurrentBet(bet);

    setBetHistory(prev => [

      {
        id: Date.now(),
        ...bet,
        status: "Pending"
      },

      ...prev

    ]);

    return true;

  };

  return (

    <GameContext.Provider
      value={{

        wallet,
        setWallet,

        betHistory,
        setBetHistory,

        resultHistory,
        setResultHistory,

        currentBet,
        setCurrentBet,

        period,
        setPeriod,

        seconds,
        setSeconds,

        placeBet

      }}
    >

      {children}

    </GameContext.Provider>

  );

}

export default GameProvider;