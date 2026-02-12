import React, { useEffect } from "react";
import "./Popup.css";
import { useHomeContext } from "../context/HomeConetx";
import { icon } from "../utils/icon";

const MaxBetPopup: React.FC = () => {
  const { maxBetPopup, setMaxBetPopup } = useHomeContext();
  
  useEffect(() => {
    let timer: number;
    if (maxBetPopup) {
      timer = setTimeout(() => {
        setMaxBetPopup(false);
      }, 3000);
    }
    return () => {
      clearTimeout(timer);
    };
  }, [maxBetPopup, setMaxBetPopup]);
  
  return (
    <div className="toast-center">
      <div className="toast-container maxbet-container">
        <div className="image-wrapper">
          <img src={icon.RedLine} alt="max bet"/>
          <span className="overlay-text maxbet-text">
            Max Bet Amount: 25,000
          </span>
        </div>
      </div>
    </div>
  );
};

export default MaxBetPopup;