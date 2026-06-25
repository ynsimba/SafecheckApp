export { MainSidebar, mainSidebarConfig } from "./main-sidebar";
export type { MainSidebarConfig, NavItem, NavSection } from "./main-sidebar";

export { Header, headerConfig } from "./header";
export type { HeaderAction, HeaderConfig } from "./header";

export { DashboardShell, AppPageLayout, SidebarProvider, useSidebar } from "./dashboard-shell";

export { OverallBalance, overallBalanceConfig } from "./overall-balance";
export type {
  BalanceDataPoint,
  BalanceView,
  OverallBalanceConfig,
  QuickStat,
} from "./overall-balance";

export { ROIChart, roiChartConfig } from "./roi-chart";
export type { ROIConfig, ROIDataPoint } from "./roi-chart";

export { TotalFollowers, totalFollowersConfig } from "./total-followers";
export type { StatCardConfig } from "./total-followers";

export { TotalIncome, totalIncomeConfig } from "./total-income";

export { CurrentBalance, currentBalanceConfig } from "./current-balance";

export { StatCardsRow } from "./stat-cards-row";

export { MarketingReport, marketingReportConfig } from "./marketing-report";
export type {
  DonutSegment,
  MarketingReportConfig,
  MarketingStat,
} from "./marketing-report";

export { PaymentMethods, paymentMethodsConfig } from "./payment-methods";
export type { PaymentCard, PaymentMethodsConfig } from "./payment-methods";

export { SettingsFab, SettingsPanel, SettingsProvider, useSettings } from "./settings";
export type { SettingsTranslations, ThemePreference } from "./settings";

export { CrmDashboard } from "./crm-dashboard";

export { EcommerceDashboard, ecommerceStats, revenueData, topProducts, recentOrders, categorySales } from "./ecommerce-dashboard";
export type { EcommerceStat, Product, Order, CategorySale, RevenuePoint } from "./ecommerce-dashboard";

export { AnalyticsDashboard, analyticsStats, trafficData, trafficSources, topPages, deviceData } from "./analytics-dashboard";
export type { AnalyticsStat, TrafficPoint, TrafficSource, TopPage, DeviceData } from "./analytics-dashboard";

export { LandingDashboard, landingStats, conversionData, ctaPerformance, abTests } from "./landing-dashboard";
export type { LandingStat, ConversionPoint, CTAPerformance, ABTest } from "./landing-dashboard";

export {
  NotificationProvider,
  NotificationBell,
  useNotifications,
  initialNotifications,
} from "./notifications";
export type {
  Notification,
  NotificationType,
  NotificationItemKey,
} from "./notifications";

export {
  SearchProvider,
  SearchBar,
  SearchMobileButton,
  useSearch,
  searchIndex,
} from "./search";
export type { SearchItem, SearchItemType, SearchTranslations } from "./search";

export {
  LoginPage,
  AdminDashboardPage,
  AccountTypeSelectPage,
  RoleDashboardPage,
  EmployeesPage,
  ProvidersPage,
  BeneficiariesPage,
  AdmissionsPage,
  PackagesPage,
  CreatePackagePage,
  ConventionsPage,
  CreateConventionPage,
  AuthorizationRequestsPage,
  StatisticsPage,
  CreateDisputePage,
  GlobalInvoicePage,
  AllInvoicesPage,
  ApprovedInvoicesPage,
  RejectedInvoicesPage,
  InvoicesListPage,
  PendingInvoicesPage,
  SubmitInvoicePage,
  SafecheckLogo,
} from "./safecheck";
