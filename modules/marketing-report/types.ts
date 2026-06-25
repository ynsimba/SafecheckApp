import type { LucideIcon } from "lucide-react";

export type MarketingStat = {
  id: string;
  label: string;
  value: string;
  icon: LucideIcon;
  bg: string;
  color: string;
};

export type DonutSegment = {
  value: number;
  color: string;
};

export type MarketingReportConfig = {
  title: string;
  stats: MarketingStat[];
  donutData: DonutSegment[];
};
