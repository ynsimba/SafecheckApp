"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Plus,
  Save,
  X,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { useFormSuccess } from "@/shared/hooks/useFormSuccess";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FormField, inputClass, selectClass, textareaClass } from "../components/FormField";
import { provinceOptions, statusOptions } from "../data";

export function AddBranchPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.branchesPage.create;
  const saveSuccess = useFormSuccess();

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.nav.branches, href: "/dashboard/branches" },
          { label: labels.title },
        ]}
      />

      <div className="mb-4 flex justify-end">
        <Link
          href="/dashboard/branches"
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

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField label={labels.fields.name} required>
            <div className="relative">
              <Building2 size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input placeholder={labels.placeholders.name} className={`${inputClass} pl-9`} />
            </div>
          </FormField>

          <FormField label={labels.fields.province}>
            <div className="relative">
              <MapPin size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <select className={`${selectClass} pl-9`} defaultValue="">
                <option value="">{labels.placeholders.province}</option>
                {provinceOptions
                  .filter((option) => option.value)
                  .map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
              </select>
            </div>
          </FormField>

          <FormField label={labels.fields.address} className="md:col-span-2">
            <div className="relative">
              <MapPin size={14} className="pointer-events-none absolute left-3 top-3 text-muted" />
              <textarea
                placeholder={labels.placeholders.address}
                className={`${textareaClass} min-h-[84px] pl-9`}
              />
            </div>
          </FormField>

          <FormField label={labels.fields.phone}>
            <div className="relative">
              <Phone size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input placeholder={labels.placeholders.phone} className={`${inputClass} pl-9`} />
            </div>
          </FormField>

          <FormField label={labels.fields.email}>
            <div className="relative">
              <Mail size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input type="email" placeholder={labels.placeholders.email} className={`${inputClass} pl-9`} />
            </div>
          </FormField>

          <FormField label={labels.fields.status}>
            <div className="relative">
              <CheckCircle2 size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <select className={`${selectClass} pl-9`} defaultValue="active">
                {statusOptions
                  .filter((option) => option.value)
                  .map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
              </select>
            </div>
          </FormField>
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <div className="flex flex-wrap items-center justify-end gap-3">
            <Link
              href="/dashboard/branches"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
            >
              <X size={14} />
              {t.safecheck.cancel}
            </Link>
            <button
              type="button"
              onClick={() => saveSuccess("/dashboard/branches", t.actions.saved)}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
            >
              <Save size={14} />
              {labels.submit}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
