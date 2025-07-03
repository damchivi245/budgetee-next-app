export type Currency = {
  currency: string;
  name: string;
  symbol: string;
  flag: string;
};

export const currencies: Currency[] = [
  { currency: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸" },
  { currency: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺" },
  { currency: "JPY", name: "Japanese Yen", symbol: "¥", flag: "🇯🇵" },
  { currency: "VND", name: "Việt Nam Đồng", symbol: "VNĐ", flag: "VI" },
];
