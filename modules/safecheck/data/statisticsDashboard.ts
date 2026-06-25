import { brand } from "@/shared/lib/safecheckBrand";

export const statisticsDashboardSummary = {
  admissions: 1462,
  invoicedUsd: 0,
  companies: 2,
  hospitals: 15,
  year: 2026,
};

export const statisticsKeyIndicators = [
  {
    id: "admissions",
    value: 1462,
    icon: "home",
    color: "text-primary",
    bg: "bg-primary-soft",
    footerKey: "thisYear",
    footerColor: "text-muted",
    footerIcon: "trending",
  },
  {
    id: "invoicedAmount",
    value: 0,
    icon: "dollar",
    color: "text-green",
    bg: "bg-teal-soft",
    footerKey: "usdYear",
    footerColor: "text-muted",
    footerIcon: "dollar",
  },
  {
    id: "avgCost",
    value: 0,
    icon: "file",
    color: "text-teal",
    bg: "bg-teal-soft",
    footerKey: "usd",
    footerColor: "text-muted",
    footerIcon: "calculator",
  },
  {
    id: "companies",
    value: 2,
    icon: "building",
    color: "text-purple",
    bg: "bg-purple-soft",
    footerKey: "active",
    footerColor: "text-green",
    footerIcon: "check",
  },
  {
    id: "hospitals",
    value: 15,
    icon: "hospital",
    color: "text-yellow",
    bg: "bg-yellow-soft",
    footerKey: "partners",
    footerColor: "text-muted",
    footerIcon: "map",
  },
  {
    id: "employees",
    value: 691,
    icon: "users",
    color: "text-pink",
    bg: "bg-pink-soft",
    footerKey: "activeEmployees",
    footerColor: "text-green",
    footerIcon: "userCheck",
  },
] as const;

export const statisticsMonthlyTrend = [
  { month: "Jul 25", value: 0 },
  { month: "Aug 25", value: 0 },
  { month: "Sep 25", value: 0 },
  { month: "Oct 25", value: 0 },
  { month: "Nov 25", value: 0 },
  { month: "Dec 25", value: 0 },
  { month: "Jan 26", value: 0 },
  { month: "Feb 26", value: 92 },
  { month: "Mar 26", value: 318 },
  { month: "Apr 26", value: 286 },
  { month: "May 26", value: 224 },
  { month: "Jun 26", value: 198 },
];

export const statisticsMonthlyInvoiced = statisticsMonthlyTrend.map((item) => ({
  ...item,
  value: 0,
}));

export const statisticsAdmissionStatuses = [
  { key: "pending", value: 24, color: brand.lime },
  { key: "inProgress", value: 1394, color: brand.navy },
  { key: "completed", value: 28, color: brand.limeDark },
  { key: "transferred", value: 16, color: brand.navyLight },
];

export const statisticsInvoiceStatuses = [
  { key: "submitted", value: 9, color: brand.lime },
  { key: "underReview", value: 13, color: brand.navy },
];

export const statisticsTopMedicalActs: { name: string; value: number }[] = [];

export const statisticsFrequentDiagnostics: { name: string; value: number }[] = [];

export const statisticsCompanyExpenses: { key: string; value: number; color: string }[] = [];

export const statisticsTopHospitals = [
  { id: "medecin-de-nuit", name: "Medecin de nuit", admissions: 1279, color: brand.navy },
  { id: "afiadonbosco", name: "afiadonbosco", admissions: 158, color: brand.navyLight },
  { id: "mwangeji", name: "mwangeji", admissions: 25, color: brand.lime },
];
