export type ROIDataPoint = {
  month: string;
  value: number;
  active?: boolean;
};

export type ROIConfig = {
  title: string;
  roiValue: string;
  monthlyChange: string;
  chartData: ROIDataPoint[];
  activeColor: string;
  inactiveColor: string;
};
