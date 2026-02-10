import React, { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Socket } from "socket.io-client";
import type { Info, RoundInfo } from "../../types/socketType";
import { createSocket } from "../../utils/newSocket";
import { initialBetsState, useHomeContext } from "../HomeConetx";
import { SoundContext } from "../SoundContext";
import { pauseBgMusic, pauseWheelSound } from "../../utils/gameSetting";

interface SocketContextProps {
  info: Info;
  socketConnected: boolean;
  socket: Socket | null;
  token: string;
  gameStatus: string | null;
  roundInfo: RoundInfo;
  cardResult: number | null;
  prvResults: any[];
  setPrvResults: React.Dispatch<React.SetStateAction<any[]>>; 
  betPlaceSucc: boolean;
  setBetPlaceSucc: React.Dispatch<React.SetStateAction<boolean>>;
  winPopup: boolean;
  setWinPopup: React.Dispatch<React.SetStateAction<boolean>>;
  settlementData: any;
  setSettlementData: React.Dispatch<React.SetStateAction<any>>;
  errorText: string;
  setErrorText: React.Dispatch<React.SetStateAction<string>>;
  errorModel: boolean;
  setErrorModel: React.Dispatch<React.SetStateAction<boolean>>;
  lastResult: string;
  colorData: any[];
  miliSecond: string;
  setWinningNo: React.Dispatch<React.SetStateAction<number | null>>;
  winningNo: number | null;
}

export const SocketContext = createContext<SocketContextProps | undefined>(undefined);

export const SocketProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const rawQuery = window.location.search.substring(1);
  const decodedQuery = decodeURIComponent(rawQuery);
  
  // States
  const [info, setInfo] = useState<Info>({ user_id: "", operator_id: "", balance: "" });
  const [socketConnected, setSocketConnected] = useState<boolean>(false);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [token, setToken] = useState<string>("");
  const [gameStatus, setGameStatus] = useState<string | null>(null);
  const [cardResult, setCardResult] = useState<number | null>(null);
  const [prvResults, setPrvResults] = useState<any[]>([]);
  const [roundInfo, setRoundInfo] = useState<RoundInfo>({ id: 0, status: "", time: "" });
  const [betPlaceSucc, setBetPlaceSucc] = useState<boolean>(false);
  const [settlementData, setSettlementData] = useState<any>(null);
  const [winPopup, setWinPopup] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string>("");
  const [errorModel, setErrorModel] = useState<boolean>(false);
  const [lastResult, setLastResult] = useState<string>("0.00");
  const [colorData, setColorData] = useState<any[]>([]);
  const [miliSecond, setMiliSecond] = useState<string>("00");


  const { setBetsState } = useHomeContext();
  const { setSound } = useContext(SoundContext);

  let queryParams: any = {};
  try {
    queryParams = JSON.parse('{"' + decodedQuery.replace(/&/g, '","').replace(/=/g, '":"') + '"}', (key, value) => key === "" ? value : decodeURIComponent(value));
  } catch (e) { queryParams = {}; }

  useEffect(() => {
    if (!queryParams.id) return;

    const socketInstance = createSocket(queryParams.id, queryParams.game_id);
    setSocket(socketInstance);
    setToken(queryParams.id);

    const handleRoll = (data: string) => {
      try {
        const [lobbyId, value, miliTime, status] = data.split(":");
        setRoundInfo(prev => ({ ...prev, id: Number(lobbyId), time: value }));
        
        // Status mapping
        setGameStatus(status === "START" ? "STARTING" : miliTime);
        setMiliSecond(miliTime);

        if (status === "START") {
          setCardResult(null);
          setWinPopup(false);
          setBetPlaceSucc(false);
        } else if (["RESULT", "ENDED"].includes(miliTime)) {
          if (miliTime === "RESULT") {
            setCardResult(Number(value));
          }
        }
      } catch (err) {
        console.error("Error parsing roll data:", err);
      }
    };

    const handleInfo = (data: Info) => setInfo(data);

    const handleColorData = (data: any) => {
      try {
        const parsed = (typeof data === 'string' ? JSON.parse(data) : data).map((item: string) => {
          const [num, code] = item.split(":");
          const colorMap: any = { W: "white", B: "black", R: "red" };
          return { number: parseInt(num, 10), color: colorMap[code] };
        });
        setColorData(parsed);
      } catch (e) { console.error(e); }
    };

const handleHistory = (data: any) => {
  try {
    const parsed = Array.isArray(data) ? data : JSON.parse(data);
 
    const latestSeven = parsed.slice(-7).reverse(); 
    setPrvResults(latestSeven);
  } catch (e) { 
    console.error("History parse error:", e); 
  }
};

    const handleSettlement = (data: any) => {
      setSettlementData(data);
      setWinPopup(true);
      if (data?.status === "WIN") {
        setLastResult(data?.mywinningAmount || data?.amount);
      } else {
        setLastResult("0.00");
      }
    };

    socketInstance.on("connect", () => setSocketConnected(true));
    socketInstance.on("disconnect", () => {
      setSocketConnected(false);
      setBetsState(initialBetsState);
      setSound(false);
      pauseWheelSound();
      pauseBgMusic();
    });

    socketInstance.on("info", handleInfo);
    socketInstance.on("roll", handleRoll);
    socketInstance.on("color_data", handleColorData);
    socketInstance.on("history_data", handleHistory);
    socketInstance.on("settlement", handleSettlement);
    socketInstance.on("bet", () => setBetPlaceSucc(true));
    socketInstance.on("betError", (data: string) => {
      setErrorText(data);
      setErrorModel(true);
    });
    return () => {
      socketInstance.off("connect");
      socketInstance.off("disconnect");
      socketInstance.off("roll");
      socketInstance.off("info");
      socketInstance.off("color_data");
      socketInstance.off("history_data");
      socketInstance.off("settlement");
      socketInstance.disconnect();
    };
  }, [queryParams.id, queryParams.game_id]);

  const value: SocketContextProps = {
    info,
    socketConnected,
    socket,
    token,
    gameStatus,
    roundInfo,
    cardResult,
    prvResults,
    // setCardResult,
    setPrvResults,
    betPlaceSucc,
    setBetPlaceSucc,
    winPopup,
    setWinPopup,
    settlementData,
    setSettlementData,
    errorText,
    setErrorText,
    errorModel,
    setErrorModel,
    lastResult,
    colorData,
    miliSecond,
    winningNo: cardResult,
    setWinningNo: setCardResult
  };

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};

export const useSocketContext = () => {
  const context = useContext(SocketContext);
  if (!context) throw new Error("useSocketContext must be used within SocketProvider");
  return context;
};