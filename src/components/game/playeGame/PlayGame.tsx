import React, { useContext, useEffect, useState, useRef } from "react";
import "./PlayGame.css";
import { useHomeContext, type TeamKey, initialBetsState } from "../../../context/HomeConetx";
import { useSocketContext } from "../../../context/socket/SocketContext";
import { SoundContext } from "../../../context/SoundContext";
import { playChipSound } from "../../../utils/gameSetting";
import { formatNumber, getButtonIcon } from "../../../utils/helper";
import { icon } from "../../../utils/icon";

const PlayGame: React.FC = () => {
  const { 
    info, gameStatus, roundInfo, socket, prvResults, 
    cardResult, setPrvResults, betPlaceSucc, setBetPlaceSucc 
  } = useSocketContext();

  const { 
    betAmount, allBetsTotal, betsState, setBetsState, 
    setAllBetsTotal, setBetHistory, setTimeProgress, 
    setBalancePopup, setMaxBetPopup 
  } = useHomeContext();

  const { sound } = useContext(SoundContext);
  const [newRoundStart, setNewRoundStart] = useState<boolean>(false);
  const [winnerColor, setWinnerColor] = useState<string | null>(null);
  const hasEmittedRef = useRef(false);

  const betMapping: Record<string, number> = { r: 0, n: 1, a: 2 };

  const getRectClass = (num: number) => {
    if (num === 0) return "rect-green";
    return [1, 2, 3, 4, 5, 6, 7].includes(num) ? "rect-red" : "rect-black";
  };

  useEffect(() => {
    if (cardResult !== null) {
      const num = Number(cardResult);
      if (num === 0) setWinnerColor("n");
      else {
        const redNumbers = [1, 2, 3, 4, 5, 6, 7];
        setWinnerColor(redNumbers.includes(num) ? "r" : "a");
      }
    }
  }, [cardResult]);

  // 2. Main Game Loop Logic
  useEffect(() => {
    if (gameStatus === "ENDED") {
      if (cardResult !== null) {
        setPrvResults((prev) => {
          const isDuplicate = prev[0] === cardResult; 
          if (isDuplicate) return prev; 
          const updated = [cardResult, ...prev];
          return updated.slice(0, 7);
        });
      }

      setBetsState(JSON.parse(JSON.stringify(initialBetsState)));
      setAllBetsTotal(0);
      setBetHistory([]);
      setTimeProgress(false);
      hasEmittedRef.current = false;

      const showTimer = setTimeout(() => {
        setNewRoundStart(true);
        const hideTimer = setTimeout(() => {
          setNewRoundStart(false);
          setWinnerColor(null);
        }, 3000);
        return () => clearTimeout(hideTimer);
      }, 2000); 

      return () => clearTimeout(showTimer);
    }

    if (gameStatus === "STARTING" || gameStatus === "START") {
      setTimeProgress(true);
      setNewRoundStart(false); 
      setWinnerColor(null);
      hasEmittedRef.current = false;
      setBetPlaceSucc(false);
    }

    if (gameStatus === "PROCESSING" && !hasEmittedRef.current) {
      const activeBets = Object.entries(betsState)
        .filter(([_, value]: any) => value.total > 0)
        .map(([key, value]: any) => `${betMapping[key]}-${value.total}`);

      if (activeBets.length > 0 && socket) {
        socket.emit("message", `BT:${roundInfo?.id}:${activeBets.join(",")}`);
        hasEmittedRef.current = true;
      }
    }
  }, [gameStatus, cardResult]);

  const handleBet = (team: TeamKey) => {
    if (newRoundStart || (gameStatus !== "STARTING" && gameStatus !== "START")) return;
    const totalBetDataAmount = betAmount + allBetsTotal;
    // const currentBalance = Number(info?.balance);

    if (
      betAmount > Number(info?.balance) ||
      betAmount <= 0 ||
      totalBetDataAmount > Number(info?.balance)
    ) {
      setBalancePopup(true);
      return;
    }

    if (totalBetDataAmount > 25000) {
      setMaxBetPopup(true);
      return;
    }

    if (sound) {
      playChipSound();
    }

    if (totalBetDataAmount > 25000) {
      if (setMaxBetPopup) setMaxBetPopup(true);
      return;
    }

    if (sound) playChipSound();

    setBetsState((prev: any) => ({
      ...prev,
      [team]: { 
        ...prev[team], 
        total: prev[team].total + betAmount,
        bets: [...(prev[team].bets || []), betAmount] 
      }
    }));
    
    setAllBetsTotal((prev: number) => prev + betAmount);
    setBetHistory((prev: any) => [...prev, { team, amount: betAmount }]);
  };

  return (
    <div className="bet_panel">
      <div className="bet-grid">
        <button className={`bet-button btn-black ${winnerColor === "a" ? "win-odds-btn" : ""}`} onClick={() => handleBet("a")}>
          <div className="btn-circle-indicator"></div>
          <span className="multiplier-text">x2</span>
          {betsState.a.total > 0 && (
            <div className={`bet_coin_amt ${betPlaceSucc ? 'placed' : ''}`} style={{ backgroundImage: `url(${getButtonIcon(betsState.a.total)})` }}>
              {formatNumber(betsState.a.total)}
            </div>
          )}
        </button>

        <button className={`bet-button btn-green ${winnerColor === "n" ? "win-odds-btn" : ""}`} onClick={() => handleBet("n")}>
          <div className="btn-circle-indicator"></div>
          <span className="multiplier-text">x14</span>
          {betsState.n.total > 0 && (
            <div className={`bet_coin_amt ${betPlaceSucc ? 'placed' : ''}`} style={{ backgroundImage: `url(${getButtonIcon(betsState.n.total)})` }}>
              {formatNumber(betsState.n.total)}
            </div>
          )}
        </button>

        <button className={`bet-button btn-red ${winnerColor === "r" ? "win-odds-btn" : ""}`} onClick={() => handleBet("r")}>
          <div className="btn-circle-indicator"></div>
          <span className="multiplier-text">x2</span>
          {betsState.r.total > 0 && (
            <div className={`bet_coin_amt ${betPlaceSucc ? 'placed' : ''}`} style={{ backgroundImage: `url(${getButtonIcon(betsState.r.total)})` }}>
              {formatNumber(betsState.r.total)}
            </div>
          )}
        </button>
      </div>

      <div className="history_footer_wrapper">
        <div className="game-history-container">
          {prvResults?.slice(0, 7).map((res: any, index: number) => (
            <div 
              key={`history-${index}-${res}-${Math.random()}`} 
              className={`history-rect ${getRectClass(Number(res))} ${index === 0 ? "new-result-anim" : ""}`} 
            >
              {/* <span style={{fontSize: '10px', color: 'white'}}>{res}</span> */}
            </div>
          ))}
        </div>
      </div>

      {newRoundStart && (
        <div className="modal-backdrop-history">
          <img src={icon?.newRound} alt="NewRound" className="NewRoundImage" />
        </div>
      )}
    </div>
  );
};

export default PlayGame;