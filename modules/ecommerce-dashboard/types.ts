export type EcommerceStat = {
  id: string;
  label: string;
  value: string;
  change: string;
  bg: string;
  color: string;
};

export type Product = {
  id: string;
  name: string;
  sales: number;
  revenue: string;
  trend: string;
};

export type Order = {
  id: string;
  customer: string;
  product: string;
  amount: string;
  status: "completed" | "pending" | "shipped";
};

export type CategorySale = {
  name: string;
  value: number;
  color: string;
};

export type RevenuePoint = {
  month: string;
  revenue: number;
  orders: number;
};
