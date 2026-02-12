import React, { useContext, useEffect } from "react";
import { useSocketContext } from "../../context/socket/SocketContext";
import "./Header.css";
import { icon } from "../../utils/icon";
import RadialProgressBar from "../game/gameHeader/RadialProgressBar";
import BetPlace from "../../popups/BetPlace";
import WinPop from "../../popups/WinPop";
import Network from "../../popups/Network";
import Error from "../../popups/Error";
import { useHomeContext } from "../../context/HomeConetx";
import MaxBetPopup from "../../popups/MaxBetPopup";
import { SoundContext } from "../../context/SoundContext";
import LowAmount from "../../popups/LowAmount";

const Header: React.FC = () => {
  const { 
    token, 
    gameStatus, 
    betPlaceSucc, 
    setBetPlaceSucc, // Add this to context to clear it
    winPopup, 
    setWinPopup,     // Add this to context to clear it
    errorModel, 
    setErrorModel    // Add this to context to clear it
  } = useSocketContext();

  const { 
    balancePopup, 
    setBalancePopup, 
    maxBetPopup, 
    setMaxBetPopup 
  } = useHomeContext();

  const { sound, setSound } = useContext(SoundContext);

  // --- Auto-close Popups Logic ---
  useEffect(() => {
    let timer: any;
    if (betPlaceSucc || balancePopup || maxBetPopup || errorModel) {
      timer = setTimeout(() => {
        if (setBetPlaceSucc) setBetPlaceSucc(false);
        if (setBalancePopup) setBalancePopup(false);
        if (setMaxBetPopup) setMaxBetPopup(false);
        if (setErrorModel) setErrorModel(false);
      }, 3000); // 3 seconds baad band ho jayenge
    }
    return () => clearTimeout(timer);
  }, [betPlaceSucc, balancePopup, maxBetPopup, errorModel]);

  // Win popup thoda lamba rukna chahiye (Spin ke baad)
  useEffect(() => {
    if (winPopup) {
      const timer = setTimeout(() => {
        if (setWinPopup) setWinPopup(false);
      }, 5000); // 5 seconds for win popup
      return () => clearTimeout(timer);
    }
  }, [winPopup]);

  const handelBack = () => {
    window.location.replace(
      `https://newui-mnigmlo.taj888.com/?id=${token}&t=${Date.now()}`
    );
  };

  const toggleSound = () => {
    setSound(!sound);
  };

  return (
    <>
      <div className="header">
        {/* Back Button */}
        <div className="header_left" onClick={handelBack}>
          <div className="header_img">
            <img src={icon?.homeIcon} alt="Home" width={22} />
          </div>
        </div>

        {/* Center Timer: Sirf STARTING/START status par dikhega */}
        {/* <div className="center-part">
          {(gameStatus === "STARTING" || gameStatus === "START") && (
            <RadialProgressBar />
          )}
        </div> */}

        {/* Game Logo */}
        <div className="header_name">
          <img src={icon?.rlogo} alt="Logo" width={100} />
        </div>

        {/* Sound Toggle */}
        <div className="header_right">
          <div className="sound_box" onClick={toggleSound}>
             <img 
               src={sound ? icon?.soundIcon : icon?.mute} 
               alt="Sound Toggle" 
               width={18} 
             />
          </div>
        </div>

        {/* --- Dynamic Popups Layer --- */}
        
        {/* 1. Bet Placed Success (Jab server 'bet' event bhejta hai) */}
        {betPlaceSucc && <BetPlace />}

        {/* 2. Win Popup (Spin wheel ke baad) */}
        {winPopup && <WinPop />}

        {/* 3. Low Balance Error */}
        {balancePopup && <LowAmount />}

        {/* 4. Socket/Server Errors */}
        {errorModel && <Error />}

        {/* 5. Max Bet Limit Reached */}
        {maxBetPopup && <MaxBetPopup />}

        {/* 6. Network Connection (Hamesha background check karega) */}
        <Network />
      </div>
    </>
  );
};

export default Header;