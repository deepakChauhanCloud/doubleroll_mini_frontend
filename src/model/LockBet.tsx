import React from "react";
import { icon } from "../utils/icon";

const LockBet: React.FC = () => {
  return (
    <div className="modal-backdrop-history">
      <img src={icon?.lock} alt="" />
    </div>
  );
};

export default LockBet;
