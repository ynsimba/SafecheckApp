"use client";

import Link from "next/link";
import { ArrowLeft, Pencil } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { StandardDiagnosticCodeForm } from "../components/StandardDiagnosticCodeForm";
import {
  getStandardDiagnosticCodeById,
  loadStandardDiagnosticCodes,
  updateStandardDiagnosticCode,
} from "../standardDiagnosticCodesStorage";

type EditStandardDiagnosticCodePageProps = {
  diagnosticId: string;
};

export function EditStandardDiagnosticCodePage({ diagnosticId }: EditStandardDiagnosticCodePageProps) {
  const { t } = useTranslation();
  const labels = t.safecheck.acts.standardDiagnostics.edit;
  const diagnostic = getStandardDiagnosticCodeById(diagnosticId);

  if (!diagnostic) {
    return (
      <div className="theme-card p-6 text-sm text-muted-foreground">
        {labels.notFound}
        <Link href="/dashboard/acts/standard-diagnostics" className="ml-2 text-primary hover:underline">
          {t.safecheck.back}
        </Link>
      </div>
    );
  }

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
          <Pencil size={16} className="text-yellow" />
          {labels.cardTitle}
        </div>

        <StandardDiagnosticCodeForm
          labels={labels}
          cancelHref="/dashboard/acts/standard-diagnostics"
          initialValues={diagnostic}
          onSubmit={(values) => {
            updateStandardDiagnosticCode(loadStandardDiagnosticCodes(), diagnosticId, values);
          }}
        />
      </div>
    </>
  );
}
