"use client";

import { RoleDashboardPage } from "@/modules/safecheck";
import { hospitalStats } from "@/modules/safecheck/data";
import { useTranslation } from "@/shared/providers/LanguageProvider";

export default function HospitalDashboardPage() {
  const { t } = useTranslation();
  return (
    <RoleDashboardPage
      welcomeTitle={t.safecheck.dashboard.hospitalWelcome}
      stats={hospitalStats}
      statLabelPrefix="hospital"
    />
  );
}
