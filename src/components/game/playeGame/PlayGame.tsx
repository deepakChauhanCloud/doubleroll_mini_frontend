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
  const { info, gameStatus, roundInfo, socket, prvResults, cardResult, setPrvResults } = useSocketContext();
  const [newRoundStart, setNewRoundStart] = useState<boolean>(false);
  const [winnerColor, setWinnerColor] = useState<string | null>(null);

  const { 
    betAmount, allBetsTotal, betsState, setBetsState, 
    setAllBetsTotal, setBetHistory, setTimeProgress, setBalancePopup 
  } = useHomeContext();
  const { sound } = useContext(SoundContext);

  const betMapping: Record<string, number> = { r: 0, n: 1, a: 2 };

  // Color logic mapping
  const getRectClass = (num: number) => {
    if (num === 0) return "rect-green";
    const redNumbers = [1, 2, 3, 4, 5, 6, 7]; 
    return redNumbers.includes(num) ? "rect-red" : "rect-black";
  };

  // Set Winner Button Highlight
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

  // Handle Game States and Push/Pop History
  useEffect(() => {
    if (gameStatus === "ENDED") {
      // Push New Result to History (at the start)
      if (cardResult !== null) {
        setPrvResults((prev: any[]) => {
          const newList = [cardResult, ...prev];
          return newList.slice(0, 7); // Always keep only 7
        });
      }

      // Reset betting UI
      setBetsState(JSON.parse(JSON.stringify(initialBetsState)));
      setAllBetsTotal(0);
      setBetHistory([]);
      setTimeProgress(false);

      // New Round Overlay Logic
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
    }

    // Emit bets to socket when processing
    if (gameStatus === "PROCESSING") {
      const activeBets = Object.entries(betsState)
        .filter(([_, value]: any) => value.total > 0)
        .map(([key, value]: any) => `${betMapping[key]}-${value.total}`);

      if (activeBets.length > 0 && socket) {
        socket.emit("message", `BT:${roundInfo?.id}:${activeBets.join(",")}`);
      }
    }
  }, [gameStatus, cardResult]);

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

  return (
    <div className="bet_panel">
      <div className="bet-grid">
        <button className={`bet-button btn-black ${winnerColor === "a" ? "win-odds-btn" : ""}`} onClick={() => handleBet("a")}>
          <div className="btn-circle-indicator"></div>
          <span className="multiplier-text">x2</span>
          {betsState.a.total > 0 && (
            <div className="bet_coin_amt" style={{ backgroundImage: `url(${getButtonIcon(betsState.a.total)})` }}>
              {formatNumber(betsState.a.total)}
            </div>
          )}
        </button>

        <button className={`bet-button btn-green ${winnerColor === "n" ? "win-odds-btn" : ""}`} onClick={() => handleBet("n")}>
          <div className="btn-circle-indicator"></div>
          <span className="multiplier-text">x14</span>
          {betsState.n.total > 0 && (
            <div className="bet_coin_amt" style={{ backgroundImage: `url(${getButtonIcon(betsState.n.total)})` }}>
              {formatNumber(betsState.n.total)}
            </div>
          )}
        </button>

        <button className={`bet-button btn-red ${winnerColor === "r" ? "win-odds-btn" : ""}`} onClick={() => handleBet("r")}>
          <div className="btn-circle-indicator"></div>
          <span className="multiplier-text">x2</span>
          {betsState.r.total > 0 && (
            <div className="bet_coin_amt" style={{ backgroundImage: `url(${getButtonIcon(betsState.r.total)})` }}>
              {formatNumber(betsState.r.total)}
            </div>
          )}
        </button>
      </div>

      {/* History UI - Shows exactly 7 values */}
      <div className="history_footer_wrapper">
        <div className="game-history-container">
          {prvResults?.slice(0, 7).map((res: any, index: number) => (
            <div key={`${index}-${res}`} className={`history-rect ${getRectClass(Number(res))}`} />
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