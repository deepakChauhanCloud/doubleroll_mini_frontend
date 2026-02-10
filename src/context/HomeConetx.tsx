import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";

export const teamKeys = [..."abcdefghijklmnopqr"] as const;
export type TeamKey = (typeof teamKeys)[number];

type BetsState = {
  [key in TeamKey]: {
    bets: number[];
    total: number;
  };
};

type BetHistoryItem = {
  team: TeamKey;
  amount: number;
};

type HomeContextType = {
  openBetModal: boolean;
  setOpenBetModal: React.Dispatch<React.SetStateAction<boolean>>;
  openRulesModal: boolean;
  setOpenRulesModal: React.Dispatch<React.SetStateAction<boolean>>;
  betAmount: number;
  setBetAmount: React.Dispatch<React.SetStateAction<number>>;
  betsState: BetsState;
  setBetsState: React.Dispatch<React.SetStateAction<BetsState>>;
  openMenuModel: boolean;
  setOpenMenuModel: React.Dispatch<React.SetStateAction<boolean>>;
  openBetHistory: boolean;
  setOpenBetHistory: React.Dispatch<React.SetStateAction<boolean>>;
  openGameLimits: boolean;
  setOpenGameLimits: React.Dispatch<React.SetStateAction<boolean>>;
  allBetsTotal: number;
  setAllBetsTotal: React.Dispatch<React.SetStateAction<number>>;
  balancePopup: boolean;
  setBalancePopup: React.Dispatch<React.SetStateAction<boolean>>;
  maxBetPopup: boolean;
  setMaxBetPopup: React.Dispatch<React.SetStateAction<boolean>>;
  betHistory: BetHistoryItem[];
  setBetHistory: React.Dispatch<React.SetStateAction<BetHistoryItem[]>>;
  timeProgress: boolean;
  setTimeProgress: React.Dispatch<React.SetStateAction<boolean>>;
  menuRef: any;
  buttonRef: any;
};

const HomeContext = createContext<HomeContextType | undefined>(undefined);

interface HomeProviderProps {
  children: ReactNode;
}

export const initialBetsState: BetsState = Object.fromEntries(
  teamKeys.map((key) => [key, { bets: [], total: 0 }])
) as BetsState;

export const HomeProvider = ({ children }: HomeProviderProps) => {
  const [openBetModal, setOpenBetModal] = useState(false);
  const [openRulesModal, setOpenRulesModal] = useState<boolean>(false);
  const [betAmount, setBetAmount] = useState(25);
  const [betsState, setBetsState] = useState<BetsState>(initialBetsState);
  const [openMenuModel, setOpenMenuModel] = useState<boolean>(false);
  const [openBetHistory, setOpenBetHistory] = useState<boolean>(false);
  const [openGameLimits, setOpenGameLimits] = useState<boolean>(false);
  const [allBetsTotal, setAllBetsTotal] = useState(0);
  const [balancePopup, setBalancePopup] = useState<boolean>(false);
  const [maxBetPopup, setMaxBetPopup] = useState<boolean>(false);
  const [betHistory, setBetHistory] = useState<BetHistoryItem[]>([]);
  const [timeProgress, setTimeProgress] = useState<boolean>(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const handleClickOutside = (event: any) => {
    if (
      menuRef.current &&
      //@ts-ignore
      !menuRef.current.contains(event.target) &&
      buttonRef.current &&
      //@ts-ignore
      !buttonRef.current.contains(event.target)
    ) {
      setOpenMenuModel(false);
    }
  };

  useEffect(() => {
    if (openMenuModel) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [openMenuModel]);

  const value = {
    openBetModal,
    setOpenBetModal,
    openRulesModal,
    setOpenRulesModal,
    betAmount,
    setBetAmount,
    betsState,
    setBetsState,
    openMenuModel,
    setOpenMenuModel,
    openBetHistory,
    setOpenBetHistory,
    openGameLimits,
    setOpenGameLimits,
    allBetsTotal,
    setAllBetsTotal,
    balancePopup,
    setBalancePopup,
    maxBetPopup,
    setMaxBetPopup,
    betHistory,
    setBetHistory,
    timeProgress,
    setTimeProgress,
    menuRef,
    buttonRef,
  };

  return <HomeContext.Provider value={value}>{children}</HomeContext.Provider>;
};

export const useHomeContext = () => {
  const context = useContext(HomeContext);
  if (!context) {
    throw new Error("useHomeContext must be used within HomeProvider");
  }
  return context;
};
