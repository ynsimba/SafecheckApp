export type BalanceDataPoint = {
  month: string;
  orders: number;
  expenses: number;
};

export type QuickStat = {
  id: string;
  label: string;
  value: string;
  iconName: "shopping-bag" | "dollar" | "users" | "wallet";
  bg: string;
  color: string;
};

export type BalanceView = "orders" | "expenses";

export type OverallBalanceConfig = {
  title: string;
  amount: string;
  trend: string;
  trendPercent: number;
  chartData: BalanceDataPoint[];
  quickStats: QuickStat[];
};
