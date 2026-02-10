export type Info = {
  user_id: string;
  operator_id: string;
  balance: string;
};

export interface RoundInfo {
  id: number;
  status: string;
  time: string;
}

export type BetResult = {
  chip: number;
  amount: number;
  status: "win" | "loss";
  type: string; // e.g. "Single Number"
  winAmount: number;
  winMult: number;
};

export type SettlementData = {
  betResults: BetResult[];
  lobby_id: number;
  message: string;
  mywinningAmount: string; // backend sends string
  roundResult: number;
  status: "WIN" | "LOSS";
};
