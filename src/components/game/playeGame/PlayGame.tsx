import React, { useContext, useEffect, useState } from "react";
import "./PlayGame.css";
import { useHomeContext, type TeamKey } from "../../../context/HomeConetx";
import { useSocketContext } from "../../../context/socket/SocketContext";
import { initialBetsState } from "../../../context/HomeConetx";
import { SoundContext } from "../../../context/SoundContext";
import { playChipSound } from "../../../utils/gameSetting";
import { formatNumber, getButtonIcon } from "../../../utils/helper";
import { icon } from "../../../utils/icon";

const PlayGame: React.FC = () => {
  const { info, gameStatus, roundInfo, socket, prvResults, cardResult } = useSocketContext();
  const [newRoundStart, setNewRoundStart] = useState<boolean>(false);
  const [winnerColor, setWinnerColor] = useState<string | null>(null);

  const { 
    betAmount, allBetsTotal, betsState, setBetsState, 
    setAllBetsTotal, setBetHistory, setTimeProgress, setBalancePopup 
  } = useHomeContext();
  const { sound } = useContext(SoundContext);

  const betMapping: Record<string, number> = { r: 0, n: 1, a: 2 };

  // 1. Logic to determine winner color based on cardResult
  useEffect(() => {
    if (cardResult !== null) {
      const num = Number(cardResult);
      if (num === 0) {
        setWinnerColor("n"); // Green
      } else {
        // Red numbers based on standard roulette/your wheel data
        const redNumbers = [1, 2, 3, 5, 6, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
        setWinnerColor(redNumbers.includes(num) ? "r" : "a"); // r=Red, a=Black
      }
    } else {
      setWinnerColor(null);
    }
  }, [cardResult]);

  // 2. Main Game Status Effect
  useEffect(() => {
    if (gameStatus === "ENDED") {
      // Cleanup data for next round
      setBetsState(JSON.parse(JSON.stringify(initialBetsState)));
      setAllBetsTotal(0);
      setBetHistory([]);
      setTimeProgress(false);

      // --- TIMING LOGIC ---
      // Wait for 3 seconds (let winner highlight show first)
      const showOverlayTimer = setTimeout(() => {
        setNewRoundStart(true);

        // Hide overlay after another 3 seconds (Total 6s after ENDED)
        const hideOverlayTimer = setTimeout(() => {
          setNewRoundStart(false);
          setWinnerColor(null); // Stop highlighting winner
        }, 3000);

        return () => clearTimeout(hideOverlayTimer);
      }, 3000); // 3 Second Delay as requested

      return () => clearTimeout(showOverlayTimer);
    }

    if (gameStatus === "STARTING" || gameStatus === "START") {
      setTimeProgress(true);
      setNewRoundStart(false); 
      setWinnerColor(null);
    }

    if (gameStatus === "PROCESSING") {
      const activeBets = Object.entries(betsState)
        .filter(([_, value]: any) => value.total > 0)
        .map(([key, value]: any) => `${betMapping[key]}-${value.total}`);

      if (activeBets.length > 0 && socket) {
        socket.emit("message", `BT:${roundInfo?.id}:${activeBets.join(",")}`);
      }
    }
  }, [gameStatus, socket, roundInfo?.id]);

  const handleBet = (team: TeamKey) => {
    if (newRoundStart || (gameStatus !== "STARTING" && gameStatus !== "START")) return;

    const currentBalance = Number(info?.balance);
    if (betAmount > currentBalance || (allBetsTotal + betAmount) > currentBalance) {
      setBalancePopup(true);
      return;
    }

    if (sound) playChipSound();

    setBetsState((prev: any) => ({
      ...prev,
      [team]: { ...prev[team], total: prev[team].total + betAmount }
    }));

    setAllBetsTotal((prev: number) => prev + betAmount);
    setBetHistory((prev: any) => [...prev, { team, amount: betAmount }]);
  };

  const getRectClass = (num: number) => {
    if (num === 0) return "rect-green";
    const redNumbers = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
    return redNumbers.includes(num) ? "rect-red" : "rect-black";
  };

  return (
    <div className="bet_panel">
      <div className="bet-grid">
        {/* BLACK BUTTON */}
        <button 
          className={`bet-button btn-black ${winnerColor === "a" ? "win-odds-btn" : ""}`} 
          onClick={() => handleBet("a")}
        >
          <div className="btn-circle-indicator"></div>
          <span className="multiplier-text">x2</span>
          {betsState.a.total > 0 && (
            <div className="bet_coin_amt" style={{ backgroundImage: `url(${getButtonIcon(betsState.a.total)})` }}>
              {formatNumber(betsState.a.total)}
            </div>
          )}
        </button>

        {/* GREEN BUTTON */}
        <button 
          className={`bet-button btn-green ${winnerColor === "n" ? "win-odds-btn" : ""}`} 
          onClick={() => handleBet("n")}
        >
          <div className="btn-circle-indicator"></div>
          <span className="multiplier-text">x14</span>
          {betsState.n.total > 0 && (
            <div className="bet_coin_amt" style={{ backgroundImage: `url(${getButtonIcon(betsState.n.total)})` }}>
              {formatNumber(betsState.n.total)}
            </div>
          )}
        </button>

        {/* RED BUTTON */}
        <button 
          className={`bet-button btn-red ${winnerColor === "r" ? "win-odds-btn" : ""}`} 
          onClick={() => handleBet("r")}
        >
          <div className="btn-circle-indicator"></div>
          <span className="multiplier-text">x2</span>
          {betsState.r.total > 0 && (
            <div className="bet_coin_amt" style={{ backgroundImage: `url(${getButtonIcon(betsState.r.total)})` }}>
              {formatNumber(betsState.r.total)}
            </div>
          )}
        </button>
      </div>

      <div className="history_footer_wrapper">
        <div className="game-history-container">
          {prvResults?.slice(0, 8).map((res: any, index: number) => (
            <div key={index} className={`history-rect ${getRectClass(Number(res))}`} />
          ))}
        </div>
      </div>

      {newRoundStart && (
        <div className="NewRoundOverlays-mob">
          <img src={icon?.newRound} alt="NewRound" className="NewRoundImage" />
        </div>
      )}
    </div>
  );
};

export default PlayGame;