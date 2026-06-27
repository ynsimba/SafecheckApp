export type CacheEntry = {
  id: string;
  key: string;
  size: string;
  createdAt: string;
  expiresAt: string;
  expired: boolean;
};

const keyTemplates = [
  "dashboard_stats_admin_7ef202ca04425026b6d17453cd42900d",
  "dashboard_system_counts",
  "company_analytics_v26_4",
  "hospital_name_8",
  "provider_list_active",
  "invoice_summary_monthly",
  "admission_stats_daily",
  "user_permissions_cache",
  "convention_rates_v12",
  "package_catalog_index",
];

const sizes = ["245 B", "158 B", "1.93 KB", "2.41 KB", "312 B", "876 B", "1.12 KB", "524 B"];

function formatCacheDate(day: number, hour: number, minute: number, second: number) {
  const dd = String(day).padStart(2, "0");
  const mm = "06";
  const yyyy = "2026";
  const hh = String(hour).padStart(2, "0");
  const min = String(minute).padStart(2, "0");
  const ss = String(second).padStart(2, "0");
  return `${dd}/${mm}/${yyyy} ${hh}:${min}:${ss}`;
}

export const cacheManagementData = {
  totalEntries: 81,
  validEntries: 0,
  expiredEntries: 81,
  totalSizeKb: 51.42,
  maxSizeMb: 50,
  usagePercent: 0.1,
} as const;

export const cacheEntries: CacheEntry[] = Array.from({ length: cacheManagementData.totalEntries }, (_, index) => {
  const template = keyTemplates[index % keyTemplates.length];
  const suffix = index >= keyTemplates.length ? `_${index + 1}` : "";
  const day = 27 - Math.floor(index / 12);
  const hour = 6 - Math.floor((index % 12) / 2);
  const minute = 58 - (index % 60);
  const second = 18 - (index % 18);
  const created = formatCacheDate(Math.max(day, 24), Math.max(hour, 0), Math.max(minute, 0), Math.max(second, 0));
  const expires = formatCacheDate(Math.max(day, 24), Math.max(hour + 1, 1), Math.max(minute, 0), Math.max(second, 0));

  return {
    id: String(index + 1),
    key: `${template}${suffix}`,
    size: sizes[index % sizes.length],
    createdAt: created,
    expiresAt: expires,
    expired: true,
  };
});
