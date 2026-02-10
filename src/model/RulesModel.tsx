import React from "react";
import { icon } from "../utils/icon";
import "./model.css";
import { useHomeContext } from "../context/HomeConetx";

const RulesModel: React.FC = () => {
  const { setOpenRulesModal } = useHomeContext();
  return (
    <div className="modal-backdrop-history" style={{ zIndex: "102" }}>
      <div className="bet_history_model">
        <div className="bet_history_hrader">
          Game Rules
          <img
            src={icon?.crossIcon}
            alt=""
            className="cross_icon"
            onClick={() => setOpenRulesModal(false)}
          />
        </div>
        <div className="rules_container">
         <p>Bet on your lucky color 🔴 🟢 ⚫️ and win big 💰 in Double Roll!</p>

          <div className="pout_con">
            <div className="payout_text">How to Play?</div>
            <p>Choose color, place a bet and wait for the round to start. Wait for the stop of roulette`s spinning. Get your winnings if the roulette stops at your odds.</p>
          </div>

        
        </div>
      </div>
    </div>
  );
};

export default RulesModel;
