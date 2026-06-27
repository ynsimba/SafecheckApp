import { Link } from "react-router-dom";
import {
  Activity,
  CalendarDays,
  CheckCircle,
  ClipboardList,
  Clock,
  DollarSign,
  FileText,
  Home,
  Hourglass,
  Minus,
  Search,
  TrendingUp,
  Upload,
  Wallet,
  XCircle,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { AuditorInvoiceDistributionChart } from "../components/auditor-dashboard/AuditorInvoiceDistributionChart";
import { AuditorProductivityIndicators } from "../components/auditor-dashboard/AuditorProductivityIndicators";
import { AuditorDashboardInvoicesSection } from "../components/auditor-dashboard/AuditorDashboardInvoicesSection";
import { auditorDashboardData } from "../data/auditorDashboard";
import { getRoleStatRoute } from "../navigation/dashboardRoutes";
import { cn } from "@/shared/lib/cn";

const indicatorIcons = {
  file: FileText,
  upload: Upload,
  wallet: Wallet,
  clock: Clock,
  check: CheckCircle,
  x: XCircle,
  clipboard: ClipboardList,
};

const footerIcons = {
  minus: Minus,
  hourglass: Hourglass,
  dollar: DollarSign,
  activity: Activity,
  trending: TrendingUp,
  x: XCircle,
};

const quickActionIcons = {
  search: Search,
  check: CheckCircle,
  x: XCircle,
  home: Home,
};

export function AuditorDashboardPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.dashboard.auditorBoard;
  const data = auditorDashboardData;

  const subtitle = labels.subtitle
    .replace("{invoices}", String(data.header.invoicesToAudit))
    .replace("{requests}", String(data.header.pendingRequests));

  return (
    <div className="space-y-5">
      <div className="theme-card p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft">
              <Search size={22} className="text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{labels.pageTitle}</h1>
              <p className="mt-1 text-sm text-muted">{subtitle}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex rounded-full bg-primary-soft px-4 py-2 text-xs font-semibold text-primary">
              {data.header.roleBadge}
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground">
              <CalendarDays size={16} className="text-primary" />
              {data.header.displayDate}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.indicators.map((indicator) => {
          const Icon = indicatorIcons[indicator.icon];
          const FooterIcon = footerIcons[indicator.footerIcon];
          const label = labels.indicators[indicator.id as keyof typeof labels.indicators];
          const footer = labels.indicatorFooters[indicator.footerKey as keyof typeof labels.indicatorFooters];

          return (
            <Link
              key={indicator.id}
              to={getRoleStatRoute("auditor", indicator.id)}
              className="theme-card flex items-center gap-4 p-5 transition-all hover:border-accent/40 hover:shadow-[var(--shadow)]"
            >
              <div
                className={cn(
                  "flex h-14 w-14 shrink-0 items-center justify-center rounded-full",
                  indicator.iconClassName,
                )}
              >
                <Icon size={24} strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-muted">{label}</p>
                <p className="mt-0.5 text-2xl font-bold text-foreground">{indicator.value}</p>
                <p className={cn("mt-1 flex items-center gap-1 text-xs", indicator.footerClassName)}>
                  <FooterIcon size={12} />
                  {footer}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {data.quickActions.map((action) => {
          const Icon = quickActionIcons[action.icon];
          const label = labels.quickActions[action.id as keyof typeof labels.quickActions];

          return (
            <Link
              key={action.id}
              to={action.href}
              className="theme-card flex flex-col items-center justify-center px-4 py-6 transition-colors hover:border-accent/40 hover:bg-card-muted"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft">
                <Icon size={22} className={action.iconClassName} strokeWidth={1.75} />
              </div>
              <span className="mt-3 text-center text-sm font-medium text-foreground">{label}</span>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <AuditorInvoiceDistributionChart />
        <AuditorProductivityIndicators />
      </div>

      <AuditorDashboardInvoicesSection />
    </div>
  );
}
