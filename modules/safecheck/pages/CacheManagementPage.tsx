"use client";

import { useTranslation } from "@/shared/providers/LanguageProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";

export function CacheManagementPage() {
  const { t } = useTranslation();

  return (
    <>
      <Breadcrumbs items={[{ label: t.safecheck.nav.cacheManagement }]} />
      <div className="theme-card p-6">
        <h1 className="text-xl font-bold text-foreground">{t.safecheck.nav.cacheManagement}</h1>
        <p className="mt-2 text-sm text-muted">{t.safecheck.system.cache.description}</p>
      </div>
    </>
  );
}
