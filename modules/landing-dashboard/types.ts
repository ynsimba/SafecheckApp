export type LandingStat = {
  id: string;
  label: string;
  value: string;
  change: string;
  bg: string;
  color: string;
};

export type ConversionPoint = {
  week: string;
  signups: number;
  conversions: number;
};

export type CTAPerformance = {
  name: string;
  clicks: number;
  rate: string;
};

export type ABTest = {
  variant: string;
  visitors: number;
  conversions: number;
  winner?: boolean;
};
