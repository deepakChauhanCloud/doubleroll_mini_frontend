import { icon } from "./icon";

export type BetData = {
  chipAmount: string;
  chipColor: any;
  betAmount: number;
};

export type BetButton = {
  btnNo: string;
  teamKey: string;
};

export const betDataList: BetData[] = [
  { chipAmount: "25", chipColor: "redChip", betAmount: 25 },
  { chipAmount: "50", chipColor: "pinkChip", betAmount: 50 },
  // { chipAmount: "500", chipColor: "orangebtn", betAmount: 100 },
  { chipAmount: "100", chipColor: "greenChip", betAmount: 100 },
  { chipAmount: "500", chipColor: "blueChip", betAmount: 500 },
  { chipAmount: "1K", chipColor: "yellowChip", betAmount: 1000 },
  // { chipAmount: "10K", chipColor: "purpulChip", betAmount: 10000 },
];

// export const betButtons: BetButton[] = [
//   { btnNo: "2", teamKey: "a" },
//   { btnNo: "4", teamKey: "b" },
//   { btnNo: "6", teamKey: "c" },
//   { btnNo: "8", teamKey: "d" },
//   { btnNo: "10", teamKey: "e" },
//   { btnNo: "12", teamKey: "f" },
//   { btnNo: "1", teamKey: "g" },
//   { btnNo: "3", teamKey: "h" },
//   { btnNo: "5", teamKey: "i" },
//   { btnNo: "7", teamKey: "j" },
//   { btnNo: "9", teamKey: "k" },
//   { btnNo: "11", teamKey: "l" },
//   { btnNo: "1-6", teamKey: "m" },
//   { btnNo: "even", teamKey: "n" },
//   { btnNo: "g", teamKey: "o" },
//   { btnNo: "r", teamKey: "p" },
//   { btnNo: "odd", teamKey: "q" },
//   { btnNo: "7-12", teamKey: "r" },
// ];

// export const getButtonIcon = (amount: number): string => {
//   if (amount >= 10000) return icon?.purpulChip;
//   if (amount >= 5000) return icon?.yellowChip;
//   if (amount >= 1000) return icon?.blueChip;
//   if (amount >= 500) return icon?.greenChip;
//   if (amount >= 100) return icon?.pinkChip;
//   return icon?.redChip;
// };


export const getButtonIcon = (amount: number): string => {
  if (amount >= 10000) return icon?.blankpurpul;
  if (amount >= 5000) return icon?.blankpink;
  if (amount >= 1000) return icon?.blankgrey;
  if (amount >= 500) return icon?.blankred;
  if (amount >= 100) return icon?.blankgreen;
  return icon?.blankgreen;
};

export function formatNumber(value: number): string {
  if (value >= 1000000000) {
    return (value / 1000000000).toFixed(1).replace(/\.0$/, "") + "B";
  }
  if (value >= 1000_000) {
    return (value / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (value >= 1_000) {
    return (value / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  }
  return value.toString();
}

export const betGridConfig = [
  {
    label: "2",
    mult: "11.64",
    key: "a",
    className: "grey_cell",
    hasBet: false,
  },
  {
    label: "4",
    mult: "11.64",
    key: "b",
    className: "grey_cell",
    hasBet: false,
  },
  {
    label: "6",
    mult: "11.64",
    key: "c",
    className: "grey_cell",
    hasBet: false,
  },
  { label: "8", mult: "11.64", key: "d", className: "red_cell", hasBet: false },
  {
    label: "10",
    mult: "11.64",
    key: "e",
    className: "red_cell",
    hasBet: false,
  },
  {
    label: "12",
    mult: "11.64",
    key: "f",
    className: "red_cell",
    hasBet: false,
  },

  { label: "1", mult: "11.64", key: "g", className: "red_cell", hasBet: false },
  { label: "3", mult: "11.64", key: "h", className: "red_cell", hasBet: false },
  { label: "5", mult: "11.64", key: "i", className: "red_cell", hasBet: false },
  {
    label: "7",
    mult: "11.64",
    key: "j",
    className: "grey_cell",
    hasBet: false,
  },
  {
    label: "9",
    mult: "11.64",
    key: "k",
    className: "grey_cell",
    hasBet: false,
  },
  {
    label: "11",
    mult: "11.64",
    key: "l",
    className: "grey_cell",
    hasBet: false,
  },

  {
    label: "1–6",
    mult: "1.94",
    key: "m",
    className: "dark_cell",
    hasBet: false,
  },
  {
    label: "Even",
    mult: "1.94",
    key: "n",
    className: "dark_cell",
    hasBet: false,
  },
  { label: "", mult: "1.94", key: "o", className: "gray_btn", hasBet: false },
  { label: "", mult: "1.94", key: "p", className: "red_btn", hasBet: false },
  {
    label: "Odd",
    mult: "1.94",
    key: "q",
    className: "dark_cell",
    hasBet: false,
  },
  {
    label: "7–12",
    mult: "1.94",
    key: "r",
    className: "dark_cell",
    hasBet: false,
  },
];

export const payoutData = [
  {
    betOption: "Single Number (1–12)",
    winningCondition: "Exact selected number wins",
    payout: 11.64,
  },
  {
    betOption: "1–6",
    winningCondition: "Winning number is between 1 and 6",
    payout: 1.94,
  },
  {
    betOption: "7–12",
    winningCondition: "Winning number is between 7 and 12",
    payout: 1.94,
  },
  {
    betOption: "Even",
    winningCondition: "Winning number is even",
    payout: 1.94,
  },
  {
    betOption: "Odd",
    winningCondition: "Winning number is odd",
    payout: 1.94,
  },
  {
    betOption: "Red",
    winningCondition: "Winning number is red",
    payout: 1.94,
  },
  {
    betOption: "Black",
    winningCondition: "Winning number is black",
    payout: 1.94,
  },
];



export const formatTimeAsArray = (time :any ) => {
  if (time == null || time < 0)
    return ["0", "0", ":", "0", "0", ".", "0", "0", "0"];

  const minutes = Math.floor(time / 60000);
  const seconds = Math.floor((time % 60000) / 1000);
  const milliseconds = time % 1000;

  const formattedTime =
    `${minutes < 10 ? `0${minutes}` : minutes}:` +
    `${seconds < 10 ? `0${seconds}` : seconds}.` +
    `${milliseconds.toString().padStart(3, "0")}`;

  return formattedTime.split("");
};
export const generateFakeBets = () => {
  const fakeUsers = [
    "us***it",
    "he***tm",
    "fh***fk",
    "ne***ik",
    "de***r8",
    "dl***74",
    "hd***d7",
    "hu***44",
    "ur**65",
    "dn***ur",
  ];

  const betCount = Math.floor(Math.random() * 71) + 30;

  const allowedBetAmounts = [
    50, 60, 70, 90, 100, 110, 140, 150, 300, 480, 500, 550, 1000, 11500, 2000,
    5000, 10000, 20000,
  ];

  return Array.from({ length: betCount }, () => ({
    userName: fakeUsers[Math.floor(Math.random() * fakeUsers.length)],
    betAmount:
      allowedBetAmounts[Math.floor(Math.random() * allowedBetAmounts.length)],
    chip: Math.floor(Math.random() * 3),
    isFake: true,
  }));
};

export function formatBalance(  amount: number | undefined): string {
  if (amount === undefined || amount === null) return "";
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
