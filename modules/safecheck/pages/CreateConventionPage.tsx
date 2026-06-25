"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  DollarSign,
  Info,
  Save,
  Users,
  X,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FormField, inputClass, selectClass, textareaClass } from "../components/FormField";
import {
  conventionCompanySelectOptions,
  conventionCoveredProviderOptions,
  conventionTreatmentTypeOptions,
} from "../data";
import { useFormSuccess } from "@/shared/hooks/useFormSuccess";
import { cn } from "@/shared/lib/cn";

type DependentType = "spouse" | "children" | "parents" | "other";

type ConventionFormState = {
  title: string;
  treatmentType: string;
  startDate: string;
  endDate: string;
  description: string;
  specialConditions: string;
  company: string;
  coveredProviders: string[];
  totalBudget: string;
  individualCeiling: string;
  monthlyPackageAmount: string;
  copayPct: string;
  globalBudgetAlertThreshold: string;
  individualAlertThreshold: string;
  childAgeLimit: string;
  studentChildAgeLimit: string;
  spouseAgeLimit: string;
  maxDependentsPerEmployee: string;
  coveredDependentTypes: DependentType[];
};

const initialFormState: ConventionFormState = {
  title: "",
  treatmentType: "",
  startDate: "",
  endDate: "",
  description: "",
  specialConditions: "",
  company: "",
  coveredProviders: [],
  totalBudget: "",
  individualCeiling: "",
  monthlyPackageAmount: "",
  copayPct: "0",
  globalBudgetAlertThreshold: "",
  individualAlertThreshold: "",
  childAgeLimit: "",
  studentChildAgeLimit: "",
  spouseAgeLimit: "",
  maxDependentsPerEmployee: "",
  coveredDependentTypes: [],
};

const multiSelectClass =
  "min-h-[280px] w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";

const affixInputClass =
  "h-10 w-full border border-border bg-card px-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";

const affixClass =
  "flex h-10 shrink-0 items-center border border-border bg-card-muted px-3 text-sm text-muted-foreground";

type PrefixInputProps = {
  prefix: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  min?: string;
};

function PrefixInput({ prefix, value, onChange, type = "text", min }: PrefixInputProps) {
  return (
    <div className="flex">
      <span className={cn(affixClass, "rounded-l-lg border-r-0")}>{prefix}</span>
      <input
        type={type}
        min={min}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(affixInputClass, "rounded-r-lg")}
      />
    </div>
  );
}

type SuffixInputProps = {
  suffix: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  min?: string;
  max?: string;
};

function SuffixInput({
  suffix,
  value,
  onChange,
  placeholder,
  type = "text",
  min,
  max,
}: SuffixInputProps) {
  return (
    <div className="flex">
      <input
        type={type}
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={cn(affixInputClass, "rounded-l-lg border-r-0")}
      />
      <span className={cn(affixClass, "rounded-r-lg border-l-0")}>{suffix}</span>
    </div>
  );
}

export function CreateConventionPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.conventions.create;
  const saveSuccess = useFormSuccess();
  const [form, setForm] = useState<ConventionFormState>(initialFormState);
  const [showValidation, setShowValidation] = useState(false);

  const dependentTypeKeys: DependentType[] = ["spouse", "children", "parents", "other"];

  const updateForm = <K extends keyof ConventionFormState>(
    key: K,
    value: ConventionFormState[K],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleProvidersChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = Array.from(event.target.selectedOptions).map((option) => option.value);
    updateForm("coveredProviders", selected);
  };

  const toggleDependentType = (type: DependentType) => {
    setForm((current) => ({
      ...current,
      coveredDependentTypes: current.coveredDependentTypes.includes(type)
        ? current.coveredDependentTypes.filter((item) => item !== type)
        : [...current.coveredDependentTypes, type],
    }));
  };

  const isValid =
    form.title.trim() &&
    form.treatmentType &&
    form.startDate &&
    form.endDate &&
    form.company &&
    form.coveredProviders.length > 0;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isValid) {
      setShowValidation(true);
      return;
    }
    setShowValidation(false);
    saveSuccess("/dashboard/conventions", t.actions.saved);
  };

  const optionalLabel = (field: string) => `${field} ${labels.optional}`;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.conventions.title, href: "/dashboard/conventions" },
          { label: labels.title },
        ]}
      />

      <div className="mb-4 flex justify-end">
        <Link
          href="/dashboard/conventions"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
        >
          <ArrowLeft size={14} />
          {labels.back}
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="theme-card p-6">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-foreground">
            <Info size={16} className="text-primary" />
            {labels.generalInfo}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <FormField label={labels.fields.title} required className="md:col-span-3">
              <input
                value={form.title}
                onChange={(event) => updateForm("title", event.target.value)}
                placeholder={labels.placeholders.title}
                className={inputClass}
              />
              {showValidation && !form.title.trim() && (
                <p className="mt-1 text-xs text-pink">{labels.requiredField}</p>
              )}
            </FormField>

            <FormField label={labels.fields.treatmentType} required>
              <select
                value={form.treatmentType}
                onChange={(event) => updateForm("treatmentType", event.target.value)}
                className={selectClass}
              >
                <option value="">{labels.placeholders.treatmentType}</option>
                {conventionTreatmentTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {labels.treatmentTypes[option.value as keyof typeof labels.treatmentTypes]}
                  </option>
                ))}
              </select>
              {showValidation && !form.treatmentType && (
                <p className="mt-1 text-xs text-pink">{labels.requiredField}</p>
              )}
            </FormField>

            <FormField label={labels.fields.startDate} required>
              <div className="relative">
                <CalendarDays
                  size={14}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(event) => updateForm("startDate", event.target.value)}
                  placeholder={labels.placeholders.date}
                  className={`${inputClass} pl-9`}
                />
              </div>
              {showValidation && !form.startDate && (
                <p className="mt-1 text-xs text-pink">{labels.requiredField}</p>
              )}
            </FormField>

            <FormField label={labels.fields.endDate} required>
              <div className="relative">
                <CalendarDays
                  size={14}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="date"
                  value={form.endDate}
                  onChange={(event) => updateForm("endDate", event.target.value)}
                  placeholder={labels.placeholders.date}
                  className={`${inputClass} pl-9`}
                />
              </div>
              {showValidation && !form.endDate && (
                <p className="mt-1 text-xs text-pink">{labels.requiredField}</p>
              )}
            </FormField>

            <FormField label={labels.fields.description} className="md:col-span-3">
              <textarea
                value={form.description}
                onChange={(event) => updateForm("description", event.target.value)}
                placeholder={labels.placeholders.description}
                className={textareaClass}
              />
            </FormField>

            <FormField label={labels.fields.specialConditions} className="md:col-span-3">
              <textarea
                value={form.specialConditions}
                onChange={(event) => updateForm("specialConditions", event.target.value)}
                placeholder={labels.placeholders.specialConditions}
                className={textareaClass}
              />
            </FormField>
          </div>
        </div>

        <div className="theme-card p-6">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-foreground">
            <Building2 size={16} className="text-primary" />
            {labels.contractingParties}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField label={labels.fields.company} required>
              <select
                value={form.company}
                onChange={(event) => updateForm("company", event.target.value)}
                className={selectClass}
              >
                <option value="">{labels.placeholders.company}</option>
                {conventionCompanySelectOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {showValidation && !form.company && (
                <p className="mt-1 text-xs text-pink">{labels.requiredField}</p>
              )}
            </FormField>

            <FormField
              label={`${labels.fields.coveredProviders} ${labels.fields.coveredProvidersHint}`}
              required
              hint={labels.hints.coveredProviders}
            >
              <select
                multiple
                value={form.coveredProviders}
                onChange={handleProvidersChange}
                className={multiSelectClass}
              >
                {conventionCoveredProviderOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {showValidation && form.coveredProviders.length === 0 && (
                <p className="mt-1 text-xs text-pink">{labels.requiredField}</p>
              )}
            </FormField>
          </div>
        </div>

        <div className="theme-card p-6">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-foreground">
            <DollarSign size={16} className="text-primary" />
            {labels.financialParams}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <FormField label={optionalLabel(labels.fields.totalBudget)}>
              <PrefixInput
                prefix="$"
                value={form.totalBudget}
                onChange={(value) => updateForm("totalBudget", value)}
                type="number"
                min="0"
              />
            </FormField>

            <FormField label={optionalLabel(labels.fields.individualCeiling)}>
              <PrefixInput
                prefix="$"
                value={form.individualCeiling}
                onChange={(value) => updateForm("individualCeiling", value)}
                type="number"
                min="0"
              />
            </FormField>

            <FormField label={labels.fields.monthlyPackageAmount}>
              <PrefixInput
                prefix="$"
                value={form.monthlyPackageAmount}
                onChange={(value) => updateForm("monthlyPackageAmount", value)}
                type="number"
                min="0"
              />
            </FormField>

            <FormField label={labels.fields.copayPct}>
              <SuffixInput
                suffix={labels.suffixes.percent}
                value={form.copayPct}
                onChange={(value) => updateForm("copayPct", value)}
                type="number"
                min="0"
              />
            </FormField>

            <FormField label={labels.fields.globalBudgetAlertThreshold} hint={labels.hints.globalBudgetAlert}>
              <SuffixInput
                suffix={labels.suffixes.percent}
                value={form.globalBudgetAlertThreshold}
                onChange={(value) => updateForm("globalBudgetAlertThreshold", value)}
                placeholder={labels.placeholders.globalBudgetAlertThreshold}
                type="number"
                min="0"
                max="100"
              />
            </FormField>

            <FormField
              label={optionalLabel(labels.fields.individualAlertThreshold)}
              hint={labels.hints.individualAlert}
            >
              <SuffixInput
                suffix={labels.suffixes.percent}
                value={form.individualAlertThreshold}
                onChange={(value) => updateForm("individualAlertThreshold", value)}
                placeholder={labels.placeholders.individualAlertThreshold}
                type="number"
                min="0"
                max="100"
              />
            </FormField>
          </div>
        </div>

        <div className="theme-card p-6">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-foreground">
            <Users size={16} className="text-primary" />
            {labels.beneficiaryRules}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <FormField label={labels.fields.childAgeLimit}>
              <SuffixInput
                suffix={labels.suffixes.years}
                value={form.childAgeLimit}
                onChange={(value) => updateForm("childAgeLimit", value)}
                placeholder={labels.placeholders.childAgeLimit}
                type="number"
                min="0"
              />
            </FormField>

            <FormField label={labels.fields.studentChildAgeLimit}>
              <SuffixInput
                suffix={labels.suffixes.years}
                value={form.studentChildAgeLimit}
                onChange={(value) => updateForm("studentChildAgeLimit", value)}
                placeholder={labels.placeholders.studentChildAgeLimit}
                type="number"
                min="0"
              />
            </FormField>

            <FormField label={optionalLabel(labels.fields.spouseAgeLimit)}>
              <SuffixInput
                suffix={labels.suffixes.years}
                value={form.spouseAgeLimit}
                onChange={(value) => updateForm("spouseAgeLimit", value)}
                placeholder={labels.placeholders.spouseAgeLimit}
                type="number"
                min="0"
              />
            </FormField>

            <FormField label={labels.fields.maxDependentsPerEmployee}>
              <input
                type="number"
                min="0"
                value={form.maxDependentsPerEmployee}
                onChange={(event) => updateForm("maxDependentsPerEmployee", event.target.value)}
                placeholder={labels.placeholders.maxDependentsPerEmployee}
                className={inputClass}
              />
            </FormField>
          </div>

          <div className="mt-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {labels.fields.coveredDependentTypes}
            </p>
            <div className="flex flex-wrap gap-6">
              {dependentTypeKeys.map((type) => (
                <label key={type} className="inline-flex cursor-pointer items-center gap-2 text-sm text-foreground">
                  <input
                    type="checkbox"
                    checked={form.coveredDependentTypes.includes(type)}
                    onChange={() => toggleDependentType(type)}
                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary/20"
                  />
                  {labels.dependentTypes[type]}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Link
            href="/dashboard/conventions"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-card-muted"
          >
            <X size={16} />
            {labels.cancel}
          </Link>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            <Save size={16} />
            {labels.submit}
          </button>
        </div>
      </form>
    </>
  );
}
