import { Link } from "react-router-dom";
import {
  FileText,
  Clock,
  CheckCircle,
  Home,
  Minus,
  Hourglass,
  TrendingUp,
  Activity,
  Users,
  UserRound,
  FileSearch,
  History,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { adminKeyIndicators, adminQuickLinks } from "../../data/adminDashboard";
import { adminIndicatorRoutes } from "../../navigation/dashboardRoutes";

const indicatorIcons = {
  file: FileText,
  clock: Clock,
  check: CheckCircle,
  home: Home,
};

const footerIcons = {
  minus: Minus,
  hourglass: Hourglass,
  trending: TrendingUp,
  activity: Activity,
};

const quickLinkIcons = {
  file: FileText,
  home: Home,
  users: Users,
  provider: UserRound,
  conventions: FileSearch,
  logs: History,
};

export function AdminKeyIndicators() {
  const { t } = useTranslation();
  const labels = t.safecheck.adminDashboard.indicators;
  const footers = t.safecheck.adminDashboard.indicatorFooters;

  return (
    <section className="mt-6">
      <h2 className="mb-4 text-[11px] font-semibold uppercase tracking-wider text-muted">
        {t.safecheck.adminDashboard.keyIndicators}
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {adminKeyIndicators.map((indicator) => {
          const Icon = indicatorIcons[indicator.icon];
          const FooterIcon = footerIcons[indicator.footerIcon];
          const label = labels[indicator.id as keyof typeof labels];
          let footer = footers[indicator.footerKey as keyof typeof footers];
          if (indicator.id === "admissions") {
            footer = footer.replace("{count}", String(indicator.value));
          }

          return (
            <Link
              key={indicator.id}
              to={adminIndicatorRoutes[indicator.id as keyof typeof adminIndicatorRoutes]}
              className="theme-card flex items-center gap-4 p-5 transition-all hover:border-accent/40 hover:shadow-[var(--shadow)]"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-soft">
                <Icon size={24} className="text-primary" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-muted">{label}</p>
                <p className="mt-0.5 text-2xl font-bold text-foreground">{indicator.value}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                  <FooterIcon size={12} />
                  {footer}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function AdminQuickLinks() {
  const { t } = useTranslation();
  const labels = t.safecheck.adminDashboard.quickLinks;

  return (
    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
      {adminQuickLinks.map((link) => {
        const Icon = quickLinkIcons[link.icon];
        const label = labels[link.id as keyof typeof labels];

        return (
          <Link
            key={link.id}
            to={link.href}
            className="theme-card flex flex-col items-center justify-center px-4 py-6 transition-colors hover:border-accent/40 hover:bg-card-muted"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft">
              <Icon size={22} className="text-primary" strokeWidth={1.75} />
            </div>
            <span className="mt-3 text-center text-sm font-medium text-foreground">{label}</span>
          </Link>
        );
      })}
    </div>
  );
}
