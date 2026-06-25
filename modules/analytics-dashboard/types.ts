export type AnalyticsStat = {
  id: string;
  label: string;
  value: string;
  change: string;
  bg: string;
  color: string;
};

export type TrafficPoint = {
  day: string;
  visitors: number;
  pageViews: number;
};

export type TrafficSource = {
  name: string;
  value: number;
  color: string;
};

export type TopPage = {
  path: string;
  views: number;
  bounce: string;
};

export type DeviceData = {
  device: string;
  value: number;
};
