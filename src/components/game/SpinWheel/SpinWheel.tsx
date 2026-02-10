import React, { useEffect, useState } from "react";
import { icon } from "../../../utils/icon";
import { useSocketContext } from "../../../context/socket/SocketContext";
import "./SpinWheel.css";

const colorData = [
  { number: 1, color: "red" }, { number: 14, color: "black" },
  { number: 2, color: "red" }, { number: 13, color: "black" },
  { number: 3, color: "red" }, { number: 12, color: "black" },
  { number: 4, color: "red" }, { number: 0, color: "green" },
  { number: 11, color: "black" }, { number: 5, color: "red" },
  { number: 10, color: "black" }, { number: 6, color: "red" },
  { number: 9, color: "black" }, { number: 7, color: "red" },
  { number: 8, color: "black" }
];

const SpinWheel: React.FC = () => {
  const { gameStatus, cardResult } = useSocketContext();
  const [animate, setAnimate] = useState("static");

  useEffect(() => {
    // result string aur Result object handle karne ke liye normalize kiya
    const isResult = gameStatus?.toLowerCase() === "result";

    if (isResult && cardResult !== null) {
      const matchedIndex = colorData.findIndex(item => item.number === Number(cardResult));
      
      if (matchedIndex !== -1) {
        const itemWidth = 70; 
        const containerWidth = 480; 
        const centerOffset = (containerWidth / 2) - (itemWidth / 2);
        
        // Loops + Index - centering
        const stopPosition = (colorData.length * 15 + matchedIndex) * itemWidth - centerOffset;
        
        document.documentElement.style.setProperty("--endPos", `-${stopPosition}px`);
        setAnimate("static");
        setTimeout(() => setAnimate("animate"), 50);
      }
    } else {
        setAnimate("static");
    }
  }, [gameStatus, cardResult]);

  return (
    <div className="modal-backdrop-history">
      <div className="wheel-main-wrapper">
        
        <div className="custom-wheel-container">
          {/* Rolling status text overlay on wheel */}
          {animate === "animate" && (
            <div className="rolling-status-overlay">
               <span>ROLLING...</span>
            </div>
          )}

          <div className="roulette_overflow_box">
            {/* Side Fades */}
            <div className="side-fade fade-left"></div>
            <div className="side-fade fade-right"></div>

            <div className={`game-roulette__brum ${animate}`}>
              {Array.from({ length: 35 }).flatMap((_, idx) =>
                colorData.map((item, i) => (
                  <div key={`${idx}-${i}`} className={`game-roulette__item item-${item.color}`}>
                    <span>{item.number}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Pointer - Placed Downside */}
          <div className="pointer-bottom-wrapper">
             <img src={icon?.pointerIcon} alt="Pointer" className="pointer_img" />
          </div>

        </div>
      </div>
    </div>
  );
};

export default SpinWheel;