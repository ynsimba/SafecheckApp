"use client";

import { RoleDashboardPage } from "@/modules/safecheck";
import { enterpriseStats } from "@/modules/safecheck/data";
import { useTranslation } from "@/shared/providers/LanguageProvider";

export default function EnterpriseDashboardPage() {
  const { t } = useTranslation();
  return (
    <RoleDashboardPage
      welcomeTitle={t.safecheck.dashboard.enterpriseWelcome}
      stats={enterpriseStats}
      statLabelPrefix="enterprise"
    />
  );
}
