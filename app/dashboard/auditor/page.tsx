"use client";

import { RoleDashboardPage } from "@/modules/safecheck";
import { auditorStats } from "@/modules/safecheck/data";
import { useTranslation } from "@/shared/providers/LanguageProvider";

export default function AuditorDashboardPage() {
  const { t } = useTranslation();
  return (
    <RoleDashboardPage
      welcomeTitle={t.safecheck.dashboard.auditorWelcome}
      stats={auditorStats}
      statLabelPrefix="auditor"
    />
  );
}
