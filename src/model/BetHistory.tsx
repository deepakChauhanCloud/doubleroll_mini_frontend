import React, { useEffect, useState } from "react";
import "./model.css";
import { icon } from "../utils/icon";
import { useHomeContext } from "../context/HomeConetx";
import { useSocketContext } from "../context/socket/SocketContext";
import { getCaller } from "../utils/api";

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

const BetHistory: React.FC = () => {
  const { setOpenBetHistory, openBetHistory } = useHomeContext();
  const { info } = useSocketContext();
  
  const [myBetData, setMyBetData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [displayLimit, setDisplayLimit] = useState(10);

  const handleMyBet = async () => {
    setLoading(true);
    try {
      const res = await getCaller(
        `double_rool_mini/bet-history?user_id=${info?.user_id}&operator_id=${info?.operator_id}&limit=100`
      );
      setMyBetData(res?.data || []);
    } catch (error) {
      console.error("Failed to fetch bet history", error);
      setMyBetData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (openBetHistory) {
      handleMyBet();
      setDisplayLimit(10);
    }
  }, [openBetHistory]);

  const handleLoadMore = () => {
    setDisplayLimit((prev) => prev + 10);
  };

  const getWinningNumberStyle = (winNum: any) => {
    const num = Number(winNum);
    const found = colorData.find(item => item.number === num);
    const colorName = found ? found.color : "";

    if (colorName === "red") return "badge-red";
    if (colorName === "green") return "badge-green";
    if (colorName === "black") return "badge-black";
    return "badge-default";
  };

  return (
    <div className="modal-backdrop-history bet-history-z">
      <div className="bet_history_model">
        <div className="bet_history_hrader">
          <span>Bet History</span>
          <img
            src={icon?.crossIcon}
            alt="close"
            className="cross_icon"
            onClick={() => setOpenBetHistory(false)}
          />
        </div>

        <div className="middle-content history-scroll">
          <table className="betsTable">
            <thead className="sticky-header">
              <tr className="header-glassy">
                <th>Round Id</th>
                <th>Result</th>
                <th>Odds</th>
                <th>Stake</th>
                <th>P/L</th>
              </tr>
            </thead>
            <tbody>
              {loading && myBetData.length === 0 ? (
                <tr>
                  <td colSpan={5} className="loader-td">
                    <span className="loader"></span>
                  </td>
                </tr>
              ) : myBetData?.length > 0 ? (
                myBetData.slice(0, displayLimit).map((data: any, index: number) => (
                  <tr key={index} className={index % 2 === 0 ? "odd_color" : ""}>
                    <td>{data?.lobby_id}</td>
                    <td>
                       <span className={`bet-on-badge ${getWinningNumberStyle(data?.winning_number)}`}>
                         {/* {data?.winning_number ?? "-"} */}
                       </span>
                    </td>
                    <td>{data?.multiplier}x</td>
                    <td>{data?.bet_amount}</td>
                    <td className={Number(data?.win_amount) > 0 ? "text-profit" : "text-loss"}>
                      {data?.win_amount}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="no-history-td">
                    No History Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {!loading && myBetData.length > displayLimit && (
            <div className="load_more_wrapper">
              <button className="load-more-btn" onClick={handleLoadMore}>
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BetHistory;