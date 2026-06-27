export type Locale = "en" | "fr";

export type Translations = {
  nav: {
    dashboards: string;
    ecommerce: string;
    analytics: string;
    crm: string;
    landing: string;
  };
  header: {
    menu: string;
    grid: string;
    search: string;
    messages: string;
    notifications: string;
    language: string;
    settings: string;
    profile: string;
    logout: string;
    changeSession: string;
    sessionActive: string;
    userNames: {
      admin: string;
      auditor: string;
    };
  };
  shell: {
    emergencyHelp: string;
    promoTitle: string;
    promoSubtitle: string;
    promoCta: string;
    fullscreen: string;
  };
  search: import("@/modules/search/types").SearchTranslations;
  settings: import("@/modules/settings/types").SettingsTranslations;
  actions: {
    saved: string;
    exported: string;
    deleted: string;
    printed: string;
  };
  safecheck: import("./safecheck/types").SafecheckTranslations;
  common: {
    orders: string;
    expenses: string;
    clicks: string;
    winner: string;
    visitors: string;
    conversions: string;
    bounce: string;
    sales: string;
    options: string;
    order: string;
    customer: string;
    product: string;
    amount: string;
    status: string;
    balance: string;
    cardNumber: string;
    lastMonth: string;
    last12Months: string;
    january: string;
    completed: string;
    pending: string;
    shipped: string;
    devices: Record<string, string>;
    months: Record<string, string>;
    categories: Record<string, string>;
    sources: Record<string, string>;
  };
  crm: {
    pageTitle: string;
    pageDescription: string;
    overallBalance: string;
    trend: string;
    totalSales: string;
    totalProfit: string;
    totalUsers: string;
    totalExpense: string;
    roi: string;
    roiValue: string;
    monthlyChange: string;
    totalFollowers: string;
    totalIncome: string;
    currentBalance: string;
    changeFollowers: string;
    changeIncome: string;
    changeBalance: string;
    marketingReport: string;
    searchVolume: string;
    returnRatio: string;
    paymentMethods: string;
  };
  ecommerce: {
    pageTitle: string;
    pageDescription: string;
    revenueOverview: string;
    topProducts: string;
    salesByCategory: string;
    recentOrders: string;
    stats: Record<string, string>;
  };
  analytics: {
    pageTitle: string;
    pageDescription: string;
    trafficOverview: string;
    trafficSources: string;
    topPages: string;
    deviceBreakdown: string;
    stats: Record<string, string>;
  };
  landing: {
    pageTitle: string;
    pageDescription: string;
    signupsConversions: string;
    ctaPerformance: string;
    abTestResults: string;
    stats: Record<string, string>;
    ctas: Record<string, string>;
    variants: Record<string, string>;
  };
  notifications: import("@/modules/notifications/types").NotificationTranslations;
};
