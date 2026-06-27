import {
  CheckCircle2,
  CircleX,
  Clock3,
  Code2,
  HardDrive,
  Server,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { useToast } from "@/shared/providers/ToastProvider";
import { cn } from "@/shared/lib/cn";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { cacheEntries as initialCacheEntries, cacheManagementData } from "../data/cacheManagement";

type MetricCardProps = {
  label: string;
  value: string;
  hint?: string;
  icon: React.ReactNode;
  iconClassName: string;
};

function MetricCard({ label, value, hint, icon, iconClassName }: MetricCardProps) {
  return (
    <div className="theme-card p-5">
      <div className={cn("mb-4 flex h-9 w-9 items-center justify-center rounded-lg", iconClassName)}>
        {icon}
      </div>
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function CacheManagementPage() {
  const { t, locale } = useTranslation();
  const { showToast } = useToast();
  const labels = t.safecheck.system.cache;
  const data = cacheManagementData;
  const [entries, setEntries] = useState(initialCacheEntries);

  const usageLabel = labels.stats.usagePercent.replace(
    "{percent}",
    new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US", {
      style: "percent",
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format(data.usagePercent / 100),
  );

  const spaceBadge = `${data.totalSizeKb.toFixed(2)} KB / ${data.maxSizeMb} MB`;

  const handleDeleteEntry = (id: string) => {
    setEntries((current) => current.filter((entry) => entry.id !== id));
    showToast({ message: labels.entries.deleteSuccess, variant: "success" });
  };

  const handleClearAll = () => {
    setEntries([]);
    showToast({ message: labels.clearAllSuccess, variant: "success" });
  };

  return (
    <>
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Breadcrumbs homeHref="/dashboard/admin" items={[{ label: t.safecheck.nav.cacheManagement }]} />
        <button
          type="button"
          onClick={handleClearAll}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-danger px-4 py-2 text-sm font-medium text-danger transition-colors hover:bg-danger-soft sm:self-auto"
        >
          <Trash2 size={16} />
          {labels.clearAll}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label={labels.stats.totalEntries}
          value={String(entries.length)}
          icon={<Server size={18} />}
          iconClassName="bg-purple-soft text-purple"
        />
        <MetricCard
          label={labels.stats.validEntries}
          value={String(entries.filter((entry) => !entry.expired).length)}
          icon={<CheckCircle2 size={18} />}
          iconClassName="bg-green/15 text-green"
        />
        <MetricCard
          label={labels.stats.expiredEntries}
          value={String(entries.filter((entry) => entry.expired).length)}
          icon={<Clock3 size={18} />}
          iconClassName="bg-yellow/15 text-yellow"
        />
        <MetricCard
          label={labels.stats.totalSize}
          value={`${data.totalSizeKb.toFixed(2)} KB`}
          hint={usageLabel}
          icon={<HardDrive size={18} />}
          iconClassName="bg-teal/15 text-teal"
        />
      </div>

      <div className="theme-card mt-4 p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">{labels.spaceUsage.title}</h2>
          <span className="rounded-full bg-green/15 px-3 py-1 text-xs font-semibold text-green">
            {spaceBadge}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-card-muted">
          <div
            className="h-full rounded-full bg-green transition-all"
            style={{ width: `${Math.max(data.usagePercent, 0.5)}%` }}
          />
        </div>
      </div>

      <div className="theme-card mt-4 p-5">
        <h2 className="mb-4 text-sm font-semibold text-foreground">{labels.quickActions.title}</h2>
        <div className="flex flex-col gap-3 lg:flex-row">
          <button
            type="button"
            onClick={() => showToast({ message: labels.cleanExpiredSuccess, variant: "success" })}
            className="inline-flex flex-1 items-center justify-center rounded-lg border border-yellow px-4 py-2.5 text-sm font-medium text-yellow transition-colors hover:bg-yellow/10"
          >
            {labels.quickActions.cleanExpired}
          </button>
          <button
            type="button"
            onClick={() => showToast({ message: labels.clearOpcacheSuccess, variant: "success" })}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-teal px-4 py-2.5 text-sm font-medium text-teal transition-colors hover:bg-teal/10"
          >
            <Code2 size={16} />
            {labels.quickActions.clearOpcache}
          </button>
          <button
            type="button"
            onClick={() => showToast({ message: labels.disableCacheSuccess, variant: "warning" })}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-danger px-4 py-2.5 text-sm font-medium text-danger transition-colors hover:bg-danger-soft"
          >
            <CircleX size={16} />
            {labels.quickActions.disableCache}
          </button>
        </div>
      </div>

      <div className="theme-card theme-card-static mt-4 overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-sm font-semibold text-foreground">{labels.entries.title}</h2>
          <span className="flex h-7 min-w-7 items-center justify-center rounded-md bg-purple-soft px-2 text-xs font-semibold text-purple">
            {entries.length}
          </span>
        </div>

        <div className="max-h-[520px] overflow-auto">
          <table className="safecheck-table w-full min-w-[980px]">
            <thead className="sticky top-0 z-10 bg-card">
              <tr className="border-b border-border">
                {[
                  labels.entries.columns.key,
                  labels.entries.columns.size,
                  labels.entries.columns.created,
                  labels.entries.columns.expires,
                  labels.entries.columns.ttl,
                  labels.entries.columns.status,
                  labels.entries.columns.actions,
                ].map((header) => (
                  <th
                    key={header}
                    className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {entries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-sm text-muted">
                    {labels.entries.empty}
                  </td>
                </tr>
              ) : (
                entries.map((entry, index) => (
                  <tr
                    key={entry.id}
                    className={cn(
                      "border-b border-border text-sm",
                      index % 2 === 0 ? "bg-yellow-soft/25" : "bg-card",
                    )}
                  >
                    <td className="max-w-[240px] truncate px-4 py-3 font-medium text-pink">{entry.key}</td>
                    <td className="px-4 py-3 text-muted-foreground">{entry.size}</td>
                    <td className="px-4 py-3 text-muted-foreground">{entry.createdAt}</td>
                    <td className="px-4 py-3 text-muted-foreground">{entry.expiresAt}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded bg-danger px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                        {labels.entries.expired}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded bg-yellow px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                        {labels.entries.expired}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => handleDeleteEntry(entry.id)}
                        aria-label={labels.entries.deleteSuccess}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-danger text-danger transition-colors hover:bg-danger-soft"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
