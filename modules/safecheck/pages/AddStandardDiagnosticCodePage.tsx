"use client";

import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { StandardDiagnosticCodeForm } from "../components/StandardDiagnosticCodeForm";
import {
  createStandardDiagnosticCode,
  loadStandardDiagnosticCodes,
} from "../standardDiagnosticCodesStorage";

export function AddStandardDiagnosticCodePage() {
  const { t } = useTranslation();
  const labels = t.safecheck.acts.standardDiagnostics.create;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.nav.acts },
          { label: t.safecheck.acts.standardDiagnostics.title, href: "/dashboard/acts/standard-diagnostics" },
          { label: labels.title },
        ]}
      />

      <div className="mb-4 flex justify-end">
        <Link
          href="/dashboard/acts/standard-diagnostics"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
        >
          <ArrowLeft size={14} />
          {t.safecheck.back}
        </Link>
      </div>

      <div className="theme-card p-6">
        <div className="mb-6 flex items-center gap-2 text-base font-semibold text-foreground">
          <Plus size={16} className="text-primary" />
          {labels.cardTitle}
        </div>

        <StandardDiagnosticCodeForm
          labels={labels}
          cancelHref="/dashboard/acts/standard-diagnostics"
          onSubmit={(values) => {
            createStandardDiagnosticCode(loadStandardDiagnosticCodes(), values);
          }}
        />
      </div>
    </>
  );
}
