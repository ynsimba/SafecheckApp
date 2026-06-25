"use client";

import Link from "next/link";
import { ArrowLeft, FileText, Calendar } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FormField, inputClass, selectClass } from "../components/FormField";
import {
  companyOptions,
  monthOptions,
  yearOptions,
  hospitalOptions,
  actTypeOptions,
} from "../data";

export function GlobalInvoicePage() {
  const { t } = useTranslation();

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.invoices.billing },
          { label: t.safecheck.invoices.globalTitle },
        ]}
      />

      <div className="theme-card">
        <div className="border-b border-border px-6 py-5">
          <h1 className="text-lg font-semibold text-foreground">{t.safecheck.invoices.filtersTitle}</h1>
          <p className="mt-1 text-sm text-muted">{t.safecheck.invoices.filtersSubtitle}</p>
        </div>

        <div className="space-y-6 p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <FormField label={t.safecheck.fields.company} required>
              <select className={selectClass}>
                <option value="">{t.safecheck.invoices.selectCompany}</option>
                {companyOptions.filter((o) => o.value).map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </FormField>
            <FormField label={t.safecheck.invoices.month}>
              <select className={selectClass}>
                {monthOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </FormField>
            <FormField label={t.safecheck.invoices.year}>
              <select className={selectClass} defaultValue="2026">
                {yearOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </FormField>
          </div>

          <div className="flex items-center gap-2 border-y border-border py-4 text-sm text-muted">
            <Calendar size={16} className="text-purple" />
            {t.safecheck.invoices.dateRange}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label={t.safecheck.invoices.startDate} hint={t.safecheck.invoices.startDateHint}>
              <input type="date" className={inputClass} />
            </FormField>
            <FormField label={t.safecheck.invoices.endDate} hint={t.safecheck.invoices.endDateHint}>
              <input type="date" className={inputClass} />
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label={t.safecheck.invoices.systemId} hint={t.safecheck.invoices.systemIdHint}>
              <input className={inputClass} placeholder="Ex: SFC0003" />
            </FormField>
            <FormField label={t.safecheck.invoices.provider}>
              <select className={selectClass}>
                <option value="">{t.safecheck.invoices.allProviders}</option>
                {hospitalOptions.filter((o) => o.value).map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </FormField>
          </div>

          <FormField label={t.safecheck.invoices.actType}>
            <select className={selectClass}>
              {actTypeOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-6 py-4">
          <Link
            href="/dashboard/admin"
            className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-card-muted"
          >
            <ArrowLeft size={16} />
            {t.safecheck.cancel}
          </Link>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-purple px-4 py-2 text-sm font-medium text-white hover:bg-purple/90"
          >
            <FileText size={16} />
            {t.safecheck.invoices.generate}
          </button>
        </div>
      </div>
    </>
  );
}
