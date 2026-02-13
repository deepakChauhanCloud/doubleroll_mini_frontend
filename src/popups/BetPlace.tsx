import React, { useEffect } from "react";
import "./Popup.css";
import { useSocketContext } from "../context/socket/SocketContext";
import { icon } from "../utils/icon";

const BetPlace: React.FC = () => {
  const { betPlaceSucc, setBetPlaceSucc } = useSocketContext();
  useEffect(() => {
    let timer: number;
    if (betPlaceSucc) {
      timer = setTimeout(() => {
        setBetPlaceSucc(false);
      }, 3000);
    }
    return () => {
      clearTimeout(timer);
    };
  }, [betPlaceSucc, setBetPlaceSucc]);

  return (
    <div className="toast-center">
      {betPlaceSucc && (
    
         <div className="toast-container win-container">
                  <div className="image-wrapper">
                    <img src={icon.greenLine} alt="win"/>
                    <span className="overlay-text">Bet Placed Successfully</span>
                  </div>
                </div>
      )}
    </div>
  );
};

export default BetPlace;
