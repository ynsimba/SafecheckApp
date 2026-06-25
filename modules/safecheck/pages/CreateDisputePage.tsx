"use client";

import Link from "next/link";
import { ArrowLeft, FilePlus, Info } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { useFormSuccess } from "@/shared/hooks/useFormSuccess";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FormField, selectClass, textareaClass } from "../components/FormField";
import { invoiceOptions } from "../data";

export function CreateDisputePage() {
  const { t } = useTranslation();
  const saveSuccess = useFormSuccess();

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.disputes.title, href: "/dashboard/disputes/create" },
          { label: t.safecheck.disputes.create },
        ]}
      />

      <div className="theme-card">
        <div className="flex items-center gap-2 border-b border-border px-6 py-4">
          <Info size={18} className="text-primary" />
          <h1 className="text-lg font-semibold text-foreground">{t.safecheck.disputes.newTitle}</h1>
        </div>

        <div className="space-y-6 p-6">
          <FormField
            label={t.safecheck.disputes.fields.invoice}
            hint={t.safecheck.disputes.fields.invoiceHint}
          >
            <select className={selectClass} defaultValue="">
              <option value="">{t.safecheck.disputes.fields.invoicePlaceholder}</option>
              {invoiceOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </FormField>

          <FormField label={t.safecheck.disputes.fields.description}>
            <textarea
              className={textareaClass}
              placeholder={t.safecheck.disputes.fields.descriptionPlaceholder}
            />
            <div className="mt-3 rounded-lg bg-card-muted p-4 text-xs text-muted">
              <p className="font-medium text-foreground">{t.safecheck.disputes.fields.descriptionHelp}</p>
              <ul className="mt-2 list-inside list-disc space-y-1">
                {t.safecheck.disputes.fields.descriptionItems.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </FormField>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-6 py-4">
          <Link
            href="/dashboard/auditor"
            className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-card-muted"
          >
            <ArrowLeft size={16} />
            {t.safecheck.back}
          </Link>
          <button
            type="button"
            onClick={() => saveSuccess("/dashboard/auditor", t.actions.saved)}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
          >
            <FilePlus size={16} />
            {t.safecheck.disputes.submit}
          </button>
        </div>
      </div>
    </>
  );
}
