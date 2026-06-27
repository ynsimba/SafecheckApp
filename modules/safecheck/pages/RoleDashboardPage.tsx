import { useTranslation } from "@/shared/providers/LanguageProvider";
import { WelcomeBanner } from "../components/WelcomeBanner";
import { StatCard } from "../components/StatCard";
import { hospitalBrand, enterpriseBrand } from "../branding";
import { getRoleStatRoute } from "../navigation/dashboardRoutes";

const roleBrand = {
  hospital: hospitalBrand,
  enterprise: enterpriseBrand,
} as const;

const roleDashboardHref = {
  hospital: "/dashboard/hospital",
  enterprise: "/dashboard/enterprise",
} as const;

type RoleDashboardPageProps = {
  welcomeTitle: string;
  stats: DashboardStat[];
  statLabelPrefix: "admin" | "auditor" | "hospital" | "enterprise";
};

export function RoleDashboardPage({ welcomeTitle, stats, statLabelPrefix }: RoleDashboardPageProps) {
  const { t } = useTranslation();
  const statLabels = t.safecheck.dashboard.stats[statLabelPrefix];

  const brand = statLabelPrefix in roleBrand ? roleBrand[statLabelPrefix as keyof typeof roleBrand] : null;

  return (
    <>
      <WelcomeBanner
        title={welcomeTitle}
        subtitle={t.safecheck.dashboard.welcome}
        imageSrc={brand?.logo}
        imageAlt={brand?.alt ?? ""}
        emoji={brand ? "" : undefined}
        to={
          statLabelPrefix in roleDashboardHref
            ? roleDashboardHref[statLabelPrefix as keyof typeof roleDashboardHref]
            : "/dashboard/statistics"
        }
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.id}
            stat={stat}
            label={statLabels[stat.labelKey as keyof typeof statLabels]}
            to={getRoleStatRoute(statLabelPrefix, stat.id)}
          />
        ))}
      </div>
    </>
  );
}
