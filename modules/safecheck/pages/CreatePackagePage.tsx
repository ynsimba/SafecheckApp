"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Check, ChevronLeft, ChevronRight, Info } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PackageIncludedActsStep } from "../components/PackageIncludedActsStep";
import { PackageValidationStep } from "../components/PackageValidationStep";
import { FormField, inputClass, selectClass, textareaClass } from "../components/FormField";
import {
  packageCompanyFilterOptions,
  packageHospitalFilterOptions,
} from "../data";
import { useFormSuccess } from "@/shared/hooks/useFormSuccess";
import { cn } from "@/shared/lib/cn";

type Step = 0 | 1 | 2;

type PackageFormState = {
  hospital: string;
  company: string;
  name: string;
  monthlyRate: string;
  periodStart: string;
  periodEnd: string;
  description: string;
  status: "draft" | "active" | "suspended";
};

const initialFormState: PackageFormState = {
  hospital: "",
  company: "",
  name: "",
  monthlyRate: "",
  periodStart: "",
  periodEnd: "",
  description: "",
  status: "draft",
};

export function CreatePackagePage() {
  const { t } = useTranslation();
  const labels = t.safecheck.packages.create;
  const saveSuccess = useFormSuccess();
  const [step, setStep] = useState<Step>(0);
  const [form, setForm] = useState<PackageFormState>(initialFormState);
  const [showValidation, setShowValidation] = useState(false);
  const [actSearch, setActSearch] = useState("");
  const [includedActIds, setIncludedActIds] = useState<string[]>([]);

  const hospitalOptions = useMemo(
    () => packageHospitalFilterOptions.filter((option) => option.value),
    [],
  );
  const companyOptions = useMemo(
    () => packageCompanyFilterOptions.filter((option) => option.value),
    [],
  );

  const steps = ["information", "includedActs", "validation"] as const;

  const updateForm = <K extends keyof PackageFormState>(key: K, value: PackageFormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const canProceedStep0 =
    form.hospital &&
    form.company &&
    form.name.trim() &&
    form.monthlyRate.trim() &&
    form.periodStart &&
    form.periodEnd;

  const hospitalLabel =
    hospitalOptions.find((option) => option.value === form.hospital)?.label ?? form.hospital;
  const companyLabel =
    companyOptions.find((option) => option.value === form.company)?.label ?? form.company;

  const handleNext = () => {
    if (step === 0) {
      if (!canProceedStep0) {
        setShowValidation(true);
        return;
      }
      setShowValidation(false);
      setStep(1);
      return;
    }
    if (step === 1) {
      setStep(2);
    }
  };

  const handlePrevious = () => {
    setStep((current) => Math.max(0, current - 1) as Step);
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.packages.title, href: "/dashboard/packages" },
          { label: labels.title },
        ]}
      />

      <div className="mb-4 flex justify-end">
        <Link
          href="/dashboard/packages"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
        >
          <ArrowLeft size={14} />
          {labels.backToList}
        </Link>
      </div>

      <div className="theme-card">
        <div className="border-b border-border px-6 py-6">
          <div className="mx-auto flex max-w-3xl items-center justify-between">
            {steps.map((stepKey, index) => {
              const isActive = step === index;
              const isCompleted = step > index;

              return (
                <div key={stepKey} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-colors",
                        isCompleted && "bg-green text-white",
                        isActive && "bg-primary text-white",
                        !isActive && !isCompleted && "border border-border bg-card text-muted",
                      )}
                    >
                      {isCompleted ? <Check size={18} /> : index + 1}
                    </div>
                    <span
                      className={cn(
                        "max-w-[120px] text-center text-xs font-medium",
                        isCompleted && "text-green",
                        isActive && "text-primary",
                        !isActive && !isCompleted && "text-muted",
                      )}
                    >
                      {labels.steps[stepKey]}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        "mx-3 mb-6 h-px flex-1",
                        step > index ? "bg-green" : "bg-border",
                      )}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-6">
          {step === 0 && (
            <>
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Info size={16} className="text-primary" />
                {labels.generalInfo}
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField label={labels.fields.hospital} required>
                  <select
                    value={form.hospital}
                    onChange={(event) => updateForm("hospital", event.target.value)}
                    className={selectClass}
                    required
                  >
                    <option value="">{labels.placeholders.hospital}</option>
                    {hospitalOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {showValidation && !form.hospital && (
                    <p className="mt-1 text-xs text-pink">{labels.requiredField}</p>
                  )}
                </FormField>

                <FormField label={labels.fields.company} required>
                  <select
                    value={form.company}
                    onChange={(event) => updateForm("company", event.target.value)}
                    className={selectClass}
                    required
                  >
                    <option value="">{labels.placeholders.company}</option>
                    {companyOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {showValidation && !form.company && (
                    <p className="mt-1 text-xs text-pink">{labels.requiredField}</p>
                  )}
                </FormField>

                <FormField label={labels.fields.name} required className="md:col-span-2">
                  <input
                    value={form.name}
                    onChange={(event) => updateForm("name", event.target.value)}
                    placeholder={labels.placeholders.name}
                    className={inputClass}
                    required
                  />
                </FormField>

                <FormField label={labels.fields.monthlyRate} required>
                  <input
                    type="number"
                    min="0"
                    value={form.monthlyRate}
                    onChange={(event) => updateForm("monthlyRate", event.target.value)}
                    placeholder={labels.placeholders.monthlyRate}
                    className={inputClass}
                    required
                  />
                </FormField>

                <FormField label={labels.fields.periodStart} required>
                  <div className="relative">
                    <CalendarDays
                      size={14}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      type="date"
                      value={form.periodStart}
                      onChange={(event) => updateForm("periodStart", event.target.value)}
                      className={`${inputClass} pl-9`}
                      required
                    />
                  </div>
                  {showValidation && !form.periodStart && (
                    <p className="mt-1 text-xs text-pink">{labels.requiredField}</p>
                  )}
                </FormField>

                <FormField label={labels.fields.periodEnd} required>
                  <div className="relative">
                    <CalendarDays
                      size={14}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      type="date"
                      value={form.periodEnd}
                      onChange={(event) => updateForm("periodEnd", event.target.value)}
                      className={`${inputClass} pl-9`}
                      required
                    />
                  </div>
                </FormField>

                <FormField label={labels.fields.description} className="md:col-span-2">
                  <textarea
                    value={form.description}
                    onChange={(event) => updateForm("description", event.target.value)}
                    placeholder={labels.placeholders.description}
                    className={textareaClass}
                  />
                </FormField>

                <FormField label={labels.fields.status} className="md:col-span-2">
                  <select
                    value={form.status}
                    onChange={(event) =>
                      updateForm("status", event.target.value as PackageFormState["status"])
                    }
                    className={selectClass}
                  >
                    <option value="draft">{labels.statuses.draft}</option>
                    <option value="active">{labels.statuses.active}</option>
                    <option value="suspended">{labels.statuses.suspended}</option>
                  </select>
                </FormField>
              </div>
            </>
          )}

          {step === 1 && (
            <PackageIncludedActsStep
              hospital={form.hospital}
              labels={labels.includedActs}
              search={actSearch}
              onSearchChange={setActSearch}
              includedActIds={includedActIds}
              onIncludedActIdsChange={setIncludedActIds}
            />
          )}

          {step === 2 && (
            <PackageValidationStep
              labels={labels.validation}
              statusLabels={labels.statuses}
              hospital={hospitalLabel}
              company={companyLabel}
              name={form.name}
              monthlyRate={form.monthlyRate}
              periodStart={form.periodStart}
              periodEnd={form.periodEnd}
              status={form.status}
              includedActIds={includedActIds}
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-6 py-4">
          {step === 0 ? (
            <Link
              href="/dashboard/packages"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-card-muted"
            >
              <ChevronLeft size={16} />
              {labels.cancel}
            </Link>
          ) : (
            <button
              type="button"
              onClick={handlePrevious}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-card-muted"
            >
              <ChevronLeft size={16} />
              {labels.back}
            </button>
          )}

          {step < 2 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
            >
              {step === 0 ? labels.nextActs : labels.nextValidation}
              <ChevronRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => saveSuccess("/dashboard/packages", t.actions.saved)}
              className="inline-flex items-center gap-2 rounded-lg bg-green px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-green/90"
            >
              <Check size={16} />
              {labels.submit}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
