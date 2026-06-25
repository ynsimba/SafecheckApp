"use client";

import Link from "next/link";
import { ArrowLeft, Building2, FileText, MapPin, Phone, User } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { useFormSuccess } from "@/shared/hooks/useFormSuccess";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FormField, inputClass, selectClass, textareaClass } from "../components/FormField";

export function AddProviderPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.providers.create;
  const saveSuccess = useFormSuccess();

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.nav.providers, href: "/dashboard/providers" },
          { label: labels.title },
        ]}
      />

      <div className="mb-4 flex justify-end">
        <Link
          href="/dashboard/providers"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
        >
          <ArrowLeft size={14} />
          {labels.backToList}
        </Link>
      </div>

      <div className="theme-card p-6">
        <h1 className="mb-5 text-xl font-semibold text-foreground">{labels.cardTitle}</h1>

        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-primary">
          <Building2 size={14} />
          <span>{labels.baseInfo}</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <FormField label={labels.fields.commercialName} required className="md:col-span-2">
            <input placeholder={labels.placeholders.commercialName} className={inputClass} />
          </FormField>
          <FormField label={labels.fields.providerType} required>
            <select className={selectClass} defaultValue="">
              <option value="">{labels.placeholders.providerType}</option>
              <option value="hospital">Hôpital</option>
              <option value="clinic">Clinique</option>
              <option value="pharmacy">Pharmacie</option>
              <option value="cabinet">Cabinet médical</option>
            </select>
          </FormField>
          <FormField label={labels.fields.description} className="md:col-span-3">
            <textarea placeholder={labels.placeholders.description} className={textareaClass} />
          </FormField>
        </div>

        <div className="my-5 border-t border-border" />

        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-primary">
          <MapPin size={14} />
          <span>{labels.locationInfo}</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <FormField label={labels.fields.address} className="md:col-span-3">
            <textarea
              placeholder={labels.placeholders.address}
              className="min-h-[84px] w-full rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </FormField>
          <FormField label={labels.fields.city}>
            <input placeholder={labels.placeholders.city} className={inputClass} />
          </FormField>
          <FormField label={labels.fields.province}>
            <input placeholder={labels.placeholders.province} className={inputClass} />
          </FormField>
          <FormField label={labels.fields.postalCode}>
            <input placeholder={labels.placeholders.postalCode} className={inputClass} />
          </FormField>
        </div>

        <div className="my-5 border-t border-border" />

        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-primary">
          <Phone size={14} />
          <span>{labels.contactInfo}</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <FormField label={labels.fields.phone}>
            <input placeholder={labels.placeholders.phone} className={inputClass} />
          </FormField>
          <FormField label={labels.fields.email}>
            <input type="email" placeholder={labels.placeholders.email} className={inputClass} />
          </FormField>
          <FormField label={labels.fields.website}>
            <input placeholder={labels.placeholders.website} className={inputClass} />
          </FormField>
        </div>

        <div className="my-5 border-t border-border" />

        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-primary">
          <User size={14} />
          <span>{labels.contactPersonInfo}</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <FormField label={labels.fields.contactName}>
            <input placeholder={labels.placeholders.contactName} className={inputClass} />
          </FormField>
          <FormField label={labels.fields.contactPhone}>
            <input placeholder={labels.placeholders.contactPhone} className={inputClass} />
          </FormField>
          <FormField label={labels.fields.contactEmail}>
            <input type="email" placeholder={labels.placeholders.contactEmail} className={inputClass} />
          </FormField>
        </div>

        <div className="my-5 border-t border-border" />

        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-primary">
          <FileText size={14} />
          <span>{labels.administrativeInfo}</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <FormField label={labels.fields.agreementNumber}>
            <input placeholder={labels.placeholders.agreementNumber} className={inputClass} />
          </FormField>
          <FormField label={labels.fields.rccm}>
            <input placeholder={labels.placeholders.rccm} className={inputClass} />
          </FormField>
          <FormField label={labels.fields.idNat}>
            <input placeholder={labels.placeholders.idNat} className={inputClass} />
          </FormField>
          <FormField label={labels.fields.specialties} className="md:col-span-3" hint={labels.specialtiesHint}>
            <input placeholder={labels.placeholders.specialties} className={inputClass} />
          </FormField>
          <FormField label={labels.fields.status} required className="md:max-w-xs">
            <select className={selectClass} defaultValue="active">
              <option value="active">Actif</option>
              <option value="inactive">Inactif</option>
            </select>
          </FormField>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <Link
            href="/dashboard/providers"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
          >
            {t.safecheck.cancel}
          </Link>
          <button
            type="button"
            onClick={() => saveSuccess("/dashboard/providers", t.actions.saved)}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            {labels.submit}
          </button>
        </div>
      </div>
    </>
  );
}
