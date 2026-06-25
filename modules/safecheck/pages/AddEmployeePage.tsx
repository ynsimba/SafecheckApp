"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  CircleUserRound,
  Info,
  Mail,
  MapPin,
  Phone,
  Plus,
  Trash2,
  User,
  VenusAndMars,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { useFormSuccess } from "@/shared/hooks/useFormSuccess";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FormField, inputClass, selectClass } from "../components/FormField";
import { companyOptions } from "../data";

export function AddEmployeePage() {
  const { t } = useTranslation();
  const labels = t.safecheck.employees.create;
  const saveSuccess = useFormSuccess();
  const [dependents, setDependents] = useState<number[]>([]);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.nav.employees, href: "/dashboard/employees" },
          { label: labels.title },
        ]}
      />

      <div className="mb-4 flex justify-end">
        <Link
          href="/dashboard/employees"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
        >
          <ArrowLeft size={14} />
          {labels.backToList}
        </Link>
      </div>

      <div className="theme-card p-6">
        <h1 className="mb-6 text-xl font-semibold text-foreground">{labels.cardTitle}</h1>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField label={labels.fields.fullName} required>
            <div className="relative">
              <User size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input placeholder={labels.placeholders.fullName} className={`${inputClass} pl-9`} />
            </div>
          </FormField>
          <FormField label={labels.fields.companyMatricule} required>
            <div className="relative">
              <Building2 size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input placeholder={labels.placeholders.companyMatricule} className={`${inputClass} pl-9`} />
            </div>
          </FormField>

          <FormField label={labels.fields.birthDate} required>
            <div className="relative">
              <CalendarDays size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input type="date" className={`${inputClass} pl-9`} />
            </div>
          </FormField>
          <FormField label={labels.fields.gender} required>
            <div className="relative">
              <VenusAndMars size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <select className={`${selectClass} pl-9`} defaultValue="">
                <option value="">{labels.placeholders.gender}</option>
                <option value="M">Masculin</option>
                <option value="F">Féminin</option>
              </select>
            </div>
          </FormField>

          <FormField label={labels.fields.company} required>
            <div className="relative">
              <Building2 size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <select className={`${selectClass} pl-9`} defaultValue="">
                <option value="">{labels.placeholders.company}</option>
                {companyOptions
                  .filter((option) => option.value)
                  .map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
              </select>
            </div>
          </FormField>
          <FormField label={labels.fields.assignedHospital}>
            <select className={selectClass} defaultValue="">
              <option value="">{labels.placeholders.assignedHospital}</option>
              <option value="afiadonbosco">Polyclinique Afia Don Bosco</option>
              <option value="saintluc">Clinique Saint Luc</option>
            </select>
          </FormField>

          <FormField label={labels.fields.position}>
            <select className={selectClass} defaultValue="">
              <option value="">{labels.placeholders.position}</option>
              <option value="agent">Agent</option>
              <option value="chef">Chef d'antenne</option>
            </select>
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
          <FormField label={labels.fields.city}>
            <div className="relative">
              <MapPin size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input placeholder={labels.placeholders.city} className={`${inputClass} pl-9`} />
            </div>
          </FormField>

          <FormField label={labels.fields.province}>
            <select className={selectClass} defaultValue="">
              <option value="">{labels.placeholders.province}</option>
              <option value="kinshasa">Kinshasa</option>
              <option value="haut-katanga">Haut-Katanga</option>
            </select>
          </FormField>
        </div>

        <div className="mt-6 rounded-xl border border-border p-4">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Photo de l'employé
          </p>
          <div className="flex flex-col gap-4 md:flex-row md:items-start">
            <div className="flex h-28 w-28 items-center justify-center rounded-lg border border-border bg-card-muted/40 text-muted">
              <CircleUserRound size={42} />
            </div>
            <div className="flex-1">
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground file:mr-3 file:rounded-md file:border-0 file:bg-card-muted file:px-3 file:py-1.5 file:text-sm file:text-foreground"
              />
              <p className="mt-1.5 flex items-center gap-1 text-xs text-muted">
                <Info size={12} />
                Formats acceptés : JPG, PNG, WEBP. Taille max : 2 MB
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-border p-4">
          <p className="text-base font-semibold text-foreground">
            Ayant droit <span className="text-sm font-normal text-muted">(Optionnel)</span>
          </p>
          <div className="mt-3 rounded-lg bg-teal-soft px-3 py-2 text-sm text-teal">
            L'ajout d'ayant droit n'est pas obligatoire. Vous pouvez les ajouter plus tard.
          </div>
          {dependents.map((id, index) => (
            <div key={id} className="mt-3 rounded-lg border border-border p-3">
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
                <div className="lg:col-span-2">
                  <p className="text-sm font-medium text-foreground">Ayant droit {index + 1}</p>
                  <button
                    type="button"
                    onClick={() => setDependents((prev) => prev.filter((item) => item !== id))}
                    className="mt-2 inline-flex items-center gap-2 rounded-md bg-danger px-3 py-1.5 text-sm font-medium text-white hover:bg-danger/90"
                  >
                    <Trash2 size={14} />
                    Supprimer
                  </button>
                </div>

                <div className="lg:col-span-3">
                  <FormField label="NOM COMPLET">
                    <div className="relative">
                      <User size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                      <input placeholder="Ex: Jean Dupont" className={`${inputClass} pl-9`} />
                    </div>
                  </FormField>
                </div>

                <div className="lg:col-span-2">
                  <FormField label="RELATION">
                    <select className={selectClass} defaultValue="">
                      <option value="">Conjoint(e)</option>
                      <option value="conjoint">Conjoint(e)</option>
                      <option value="enfant">Enfant</option>
                      <option value="parent">Parent</option>
                    </select>
                  </FormField>
                </div>

                <div className="lg:col-span-2">
                  <FormField label="SEXE">
                    <select className={selectClass} defaultValue="">
                      <option value="">--</option>
                      <option value="M">Masculin</option>
                      <option value="F">Féminin</option>
                    </select>
                  </FormField>
                </div>

                <div className="lg:col-span-2">
                  <FormField label="DATE DE NAISSANCE">
                    <input type="date" className={inputClass} />
                  </FormField>
                </div>

                <div className="lg:col-span-1">
                  <FormField label="PHOTO">
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp"
                      className="w-full rounded-lg border border-border bg-card px-2 py-2 text-xs text-foreground file:mr-2 file:rounded file:border-0 file:bg-card-muted file:px-2 file:py-1 file:text-xs"
                    />
                  </FormField>
                </div>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setDependents((prev) => [...prev, Date.now() + Math.floor(Math.random() * 1000)])
            }
            className="mt-3 inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
          >
            <Plus size={15} />
            Ajouter un ayant droit
          </button>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <Link
            href="/dashboard/employees"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
          >
            {t.safecheck.back}
          </Link>
          <button
            type="button"
            onClick={() => saveSuccess("/dashboard/employees", t.actions.saved)}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            Enregistrer l'employé
          </button>
        </div>
      </div>
    </>
  );
}
