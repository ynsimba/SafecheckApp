"use client";

import { useTranslation } from "@/shared/providers/LanguageProvider";
import { WelcomeBanner } from "../components/WelcomeBanner";
import { StatCard } from "../components/StatCard";
import { hospitalBrand } from "../branding";
import { getRoleStatRoute } from "../navigation/dashboardRoutes";
import type { DashboardStat } from "../types";

type RoleDashboardPageProps = {
  welcomeTitle: string;
  stats: DashboardStat[];
  statLabelPrefix: "admin" | "auditor" | "hospital" | "enterprise";
};

export function RoleDashboardPage({ welcomeTitle, stats, statLabelPrefix }: RoleDashboardPageProps) {
  const { t } = useTranslation();
  const statLabels = t.safecheck.dashboard.stats[statLabelPrefix];

  return (
    <>
      <WelcomeBanner
        title={welcomeTitle}
        subtitle={t.safecheck.dashboard.welcome}
        imageSrc={statLabelPrefix === "hospital" ? hospitalBrand.logo : undefined}
        imageAlt={hospitalBrand.alt}
        emoji={statLabelPrefix === "hospital" ? "" : undefined}
        href={statLabelPrefix === "hospital" ? "/dashboard/hospital" : "/dashboard/statistics"}
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.id}
            stat={stat}
            label={statLabels[stat.labelKey as keyof typeof statLabels]}
            href={getRoleStatRoute(statLabelPrefix, stat.id)}
          />
        ))}
      </div>
    </>
  );
}
