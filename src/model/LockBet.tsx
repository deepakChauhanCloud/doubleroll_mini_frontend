import React from "react";
import { icon } from "../utils/icon";

const LockBet: React.FC = () => {
  return (
    <div className="modal-backdrop-history" style={{marginTop:"2.3rem"}}>
      <img src={icon?.lock} alt="" />
    </div>
  );
};

export default LockBet;
