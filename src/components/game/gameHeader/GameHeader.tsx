import React from "react";
import { icon } from "../../../utils/icon";
import "./GameHeader.css";
import { useHomeContext } from "../../../context/HomeConetx";
import { useSocketContext } from "../../../context/socket/SocketContext";
import RadialProgressBar from "./RadialProgressBar";

const GameHeader: React.FC = () => {
  const { setOpenBetHistory, setOpenRulesModal, allBetsTotal, buttonRef } = useHomeContext();
  const { lastResult } = useSocketContext();

  return (
    <>
      <div className="center_g_part">
        <div className="info_row">
          <div className="last_win">
            <span className="label">Last Win:</span>
            <span className="value">{lastResult || "0.00"}</span>
          </div>
          
          <RadialProgressBar />
          
          <div className="total_bet">
            <span className="label">Total Bet:</span>
            <span className="value">{allBetsTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="header_container">
        <div className="game_header">
          <div className="side_part">
            {/* History Trigger Fixed Here */}
            <div 
              className="hameburger_menu" 
              onClick={() => setOpenBetHistory(true)} 
              ref={buttonRef}
            >
              <img src={icon?.menuBar} alt="History" />
              <p className="hisRul">History</p>
            </div>
          </div>
          
          <div className="instruction_text">PLACE YOUR BET</div>

          <div className="side_part">
            <div className="rules_icon" onClick={() => setOpenRulesModal(true)}>
              <img src={icon?.rulesIcon} alt="Rules" />
              <p className="hisRul">Rules</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GameHeader;