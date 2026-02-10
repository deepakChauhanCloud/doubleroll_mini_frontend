import React, { useContext } from "react";
import "./MenuModel.css";
import { icon } from "../utils/icon";
import { useHomeContext } from "../context/HomeConetx";

const MenuModel: React.FC = () => {
  const { setOpenBetHistory, setOpenMenuModel, menuRef } =
    useHomeContext();

  return (
    <>
      <div className="" ref={menuRef}>
        <div className="tild_square"></div>
        <div className="menu_model">
          <div className="menu_container">
           

            <div
              className="single_menu"
              onClick={() => {
                setOpenBetHistory(true);
                setOpenMenuModel(false);
              }}
            >
              <img src={icon?.betHistory} alt="" />
              <div className="m_text">Bet History</div>
            </div>
          
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuModel;
