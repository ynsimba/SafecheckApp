export type StatCardConfig = {
  id: string;
  title: string;
  value: string;
  change: string;
  changeColor: string;
  bg: string;
  iconColor: string;
  iconBg: string;
  chartColor: string;
  chartData: { v: number }[];
  chartType: "bar" | "line" | "donut";
};
