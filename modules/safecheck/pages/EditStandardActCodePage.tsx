"use client";

import Link from "next/link";
import { ArrowLeft, Pencil } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { StandardActCodeForm } from "../components/StandardActCodeForm";
import {
  getStandardActCodeById,
  loadStandardActCodes,
  updateStandardActCode,
} from "../standardActCodesStorage";

type EditStandardActCodePageProps = {
  actId: string;
};

export function EditStandardActCodePage({ actId }: EditStandardActCodePageProps) {
  const { t } = useTranslation();
  const labels = t.safecheck.acts.standardCodes.edit;
  const act = getStandardActCodeById(actId);

  if (!act) {
    return (
      <div className="theme-card p-6 text-sm text-muted-foreground">
        {labels.notFound}
        <Link href="/dashboard/acts/standard-codes" className="ml-2 text-primary hover:underline">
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
          { label: t.safecheck.acts.standardCodes.title, href: "/dashboard/acts/standard-codes" },
          { label: labels.title },
        ]}
      />

      <div className="mb-4 flex justify-end">
        <Link
          href="/dashboard/acts/standard-codes"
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

        <StandardActCodeForm
          labels={labels}
          cancelHref="/dashboard/acts/standard-codes"
          initialValues={act}
          onSubmit={(values) => {
            updateStandardActCode(loadStandardActCodes(), actId, values);
          }}
        />
      </div>
    </>
  );
}
