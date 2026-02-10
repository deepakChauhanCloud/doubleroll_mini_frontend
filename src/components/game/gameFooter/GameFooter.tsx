import React from "react";
import "./GameFooter.css";
import { icon } from "../../../utils/icon";
import { betDataList } from "../../../utils/helper";
import { useHomeContext, type TeamKey, initialBetsState } from "../../../context/HomeConetx";
import { useSocketContext } from "../../../context/socket/SocketContext";

const GameFooter: React.FC = () => {
  const {
    betAmount,
    setBetAmount,
    setBetsState,
    setBetHistory,
    setAllBetsTotal,
    betHistory,
    betsState,
  } = useHomeContext();

  const { gameStatus } = useSocketContext();

  // Helper to check if betting is allowed
  const isBettingActive = gameStatus === "STARTING" || gameStatus === "START";

  const handleAmount = (amount: number) => setBetAmount(amount);

  const handleResetBtn = () => {
    // Correctly check status and history
    if (!isBettingActive || betHistory.length === 0) return;

    // Use JSON parse/stringify to ensure a clean deep copy of initial state
    setBetsState(JSON.parse(JSON.stringify(initialBetsState)));
    setBetHistory([]);
    setAllBetsTotal(0);
  };

  const handleUndo = () => {
    if (!isBettingActive || betHistory.length === 0) return;
    
    // Get the last bet from history
    const lastAction = betHistory[betHistory.length - 1];
    if (!lastAction) return;

    const teamKey = lastAction.team as TeamKey;

    setBetsState((prev) => {
      // Get bets for that specific team
      const currentTeamBets = [...prev[teamKey].bets];
      
      if (currentTeamBets.length > 0) {
        currentTeamBets.pop(); // Remove the last bet amount
        
        const newTeamTotal = currentTeamBets.reduce((sum, val) => sum + val, 0);
        
        const updatedState = {
          ...prev,
          [teamKey]: { bets: currentTeamBets, total: newTeamTotal }
        };

        // Recalculate global total from the updated state
        const newGlobalTotal = (Object.keys(updatedState) as TeamKey[]).reduce(
          (sum, key) => sum + (updatedState[key]?.total || 0),
          0
        );
        
        setAllBetsTotal(newGlobalTotal);
        return updatedState;
      }
      return prev;
    });

    // Remove the last item from history
    setBetHistory((prev) => prev.slice(0, -1));
  };

  return (
    <div className="game_footer">
      <div className="bet_coins_container">
        {/* Reset Button */}
        <div 
          className={`footer_action_btn ${(!isBettingActive || betHistory.length === 0) ? "disabled-btn" : ""}`} 
          onClick={handleResetBtn}
        >
          <img src={icon?.restIcon} alt="Reset" width={22} />
          <div className="action_text">Reset</div>
        </div>

        {/* Chips wrapper */}
        <div className="chips_wrapper">
          {betDataList?.map((data, index) => (
            <div
              className={`single_coin ${betAmount === data?.betAmount ? "amount-active" : "amount-inactive"}`}
              key={index}
              onClick={() => handleAmount(data?.betAmount)}
            >
              <img src={icon?.[data?.chipColor]} alt="chip" width={38} />
              {/* <div className="amt_chip">{data?.chipAmount}</div> */}
            </div>
          ))}
        </div>

        {/* Undo Button */}
        <div 
          className={`footer_action_btn ${(!isBettingActive || betHistory.length === 0) ? "disabled-btn" : ""}`} 
          onClick={handleUndo}
        >
          <img src={icon?.undoIcon} alt="Undo" width={22} />
          <div className="action_text">Undo</div>
        </div>
      </div>
    </div>
  );
};

export default GameFooter;