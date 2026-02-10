import React from "react";
import "./Game.css";
import GameHeader from "./gameHeader/GameHeader";
import PlayGame from "./playeGame/PlayGame";
import GameFooter from "./gameFooter/GameFooter";
import MenuModel from "../../model/MenuModel";
import { useHomeContext } from "../../context/HomeConetx";
import BetHistory from "../../model/BetHistory";
import { useSocketContext } from "../../context/socket/SocketContext";
import SpinWheel from "./SpinWheel/SpinWheel";
import LockBet from "../../model/LockBet";
import RulesModel from "../../model/RulesModel";

const Game: React.FC = () => {
  const { openMenuModel, openBetHistory, openRulesModal } = useHomeContext();
  const { gameStatus } = useSocketContext();

  return (
    <div className="layout-layer">
      <div className="layout-wrapper">
        <GameHeader />
        <PlayGame />
        <GameFooter />
        
        {/* Lock screen during Processing/Calculating */}
        {(gameStatus === "PROCESSING" || gameStatus === "CALCULATING") && <LockBet />}
        
        {/* Show Wheel only on Result */}
        {(gameStatus === "RESULT" || gameStatus === "result") && <SpinWheel />}
        
        {/* Modals */}
        {openRulesModal && <RulesModel />}
        {openMenuModel && <MenuModel />}
        {openBetHistory && <BetHistory />}
      </div>
    </div>
  );
};

export default Game;