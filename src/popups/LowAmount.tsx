import React, { useEffect } from "react";
import "./Popup.css";
import { useHomeContext } from "../context/HomeConetx";
import { icon } from "../utils/icon";

const LowAmount: React.FC = () => {
  const { balancePopup, setBalancePopup } = useHomeContext();
  useEffect(() => {
    let timer: number;
    if (balancePopup) {
      timer = setTimeout(() => {
        setBalancePopup(false);
      }, 3000);
    }
    return () => {
      clearTimeout(timer);
    };
  }, [balancePopup, setBalancePopup]);
  return (
    <div className="toast-center">
      {balancePopup && (
        <div className="toast-container loss-container">
          <div className="image-wrapper">
            <img src={icon.lossIcon} alt="loss" />
            <span className="overlay-text"> Insufficient Balance</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LowAmount;
