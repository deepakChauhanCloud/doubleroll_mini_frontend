import React, { useEffect } from "react";
import "./Popup.css";
import { useSocketContext } from "../context/socket/SocketContext";
import { icon } from "../utils/icon";

const WinPop: React.FC = () => {
  const { winPopup, setWinPopup, cashout } = useSocketContext();

  useEffect(() => {
    let timer: any;
    if (winPopup) {
      timer = setTimeout(() => {
        setWinPopup(false);
      }, 3000);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [winPopup, setWinPopup]);

  if (!winPopup) return null;

  return (
    <div className="toast-center">
      {cashout?.status === "WIN" ? (
        <div className="toast-container win-container">
          <div className="image-wrapper">
            <img src={icon.winIcon} alt="win"/>
            <span className="overlay-text">Win Amount: {cashout?.mywinningAmount || 0}</span>
          </div>
        </div>
      ) : (
        <div className="toast-container loss-container">
          <div className="image-wrapper">
            <img src={icon.lossIcon} alt="loss"/>
            <span className="overlay-text">YOU LOSS</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default WinPop;