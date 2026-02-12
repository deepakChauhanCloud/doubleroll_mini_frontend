import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
  useMemo,
} from "react";
import { Socket } from "socket.io-client";
import type { Info, RoundInfo } from "../../types/socketType";
import { createSocket } from "../../utils/newSocket";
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
  winningNo: number | null;
  setWinningNo: React.Dispatch<React.SetStateAction<number | null>>;
  cashout: any;
  setCashout: React.Dispatch<React.SetStateAction<any>>;
}

export const SocketContext = createContext<SocketContextProps | undefined>(undefined);

export const SocketProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const queryParams = useMemo(() => Object.fromEntries(new URLSearchParams(window.location.search)), []);

  const [info, setInfo] = useState<Info>({ user_id: "", operator_id: "", balance: "0" });
  const [socketConnected, setSocketConnected] = useState<boolean>(false);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [gameStatus, setGameStatus] = useState<string | null>(null);
  const [cardResult, setCardResult] = useState<number | null>(null);
  const [prvResults, setPrvResults] = useState<any[]>([]);
  const [roundInfo, setRoundInfo] = useState<RoundInfo>({ id: 0, status: "", time: "" });
  const [betPlaceSucc, setBetPlaceSucc] = useState<boolean>(false);
  const [settlementData, setSettlementData] = useState<any>(null);
  const [winPopup, setWinPopup] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string>("");
  const [errorModel, setErrorModel] = useState<boolean>(false); // Isse modal control hoga
  const [lastResult, setLastResult] = useState<string>("0.00");
  const [colorData, setColorData] = useState<any[]>([]);
  const [miliSecond, setMiliSecond] = useState<string>("00");
  const [cashout, setCashout] = useState<any>(null);

  // --- Auto-close Error Modal Effect ---
  useEffect(() => {
    if (errorModel) {
      const timer = setTimeout(() => {
        setErrorModel(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [errorModel]);

  // --- Main Socket Logic ---
  useEffect(() => {
    if (!queryParams.id) return;

    const socketInstance = createSocket(queryParams.id, queryParams.game_id);
    setSocket(socketInstance);

    const onRoll = (data: string) => {
      try {
        const [lobbyId, value, miliTime, status] = data.split(":");
        setRoundInfo((prev) => ({ ...prev, id: Number(lobbyId), time: value }));
        setGameStatus(status === "START" ? "STARTING" : miliTime);
        setMiliSecond(miliTime);

        if (status === "START") {
          setCardResult(null);
          setWinPopup(false);
          setBetPlaceSucc(false);
          setCashout(null);
        } else if (miliTime === "RESULT") {
          setCardResult(Number(value));
        }
      } catch (e) {
        console.error("Roll parse error", e);
      }
    };

    const handleSettlement = (data: any) => {
      const parsed = typeof data === "string" ? JSON.parse(data) : data;
      setCashout(parsed);
      setWinPopup(true);
      if (parsed?.status === "WIN") {
        setLastResult(parsed?.mywinningAmount || parsed?.amount || "0.00");
      }
    };

    socketInstance.on("ROLL", onRoll);
    socketInstance.on("info", (data) => setInfo(data));
    socketInstance.on("history_data", (data) => {
      try {
        const parsed = Array.isArray(data) ? data : JSON.parse(data);
        const formattedHistory = [...parsed].reverse().slice(0, 7);
        setPrvResults(formattedHistory);
      } catch (err) {
        console.error("History parse error", err);
      }
    });
    socketInstance.on("settlement", handleSettlement);
    
    socketInstance.on("betError", (msg: any) => {
        // API se message object bhi aa sakta hai string bhi
        const message = typeof msg === 'object' ? msg.message : msg;
        setErrorText(message || "Something went wrong");
        setErrorModel(true);
    });

    socketInstance.on("bet", () => setBetPlaceSucc(true));
    socketInstance.on("connect", () => setSocketConnected(true));
    socketInstance.on("disconnect", () => {
      setSocketConnected(false);
      pauseWheelSound();
      pauseBgMusic();
    });

    return () => {
      socketInstance.removeAllListeners();
      socketInstance.disconnect();
    };
  }, [queryParams]);

  const value = {
    info, socketConnected, socket, token: queryParams.id || "",
    gameStatus, roundInfo, cardResult, prvResults, setPrvResults,
    betPlaceSucc, setBetPlaceSucc, winPopup, setWinPopup,
    settlementData, setSettlementData, errorText, setErrorText,
    errorModel, setErrorModel, lastResult, colorData, miliSecond,
    winningNo: cardResult, setWinningNo: setCardResult,
    cashout, setCashout,
  };

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
};

export const useSocketContext = () => {
  const context = useContext(SocketContext);
  if (!context) throw new Error("useSocketContext error");
  return context;
};