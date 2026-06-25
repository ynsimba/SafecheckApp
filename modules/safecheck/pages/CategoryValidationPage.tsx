"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Check, Download, UserRound } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FormField, inputClass, selectClass } from "../components/FormField";
import {
  categoryValidationCategoryOptions,
  categoryValidationFilterOptions,
  categoryValidationHospitalOptions,
  categoryValidationStats,
  categoryValidations,
} from "../data";
import { CategoryActionSelect } from "../components/CategoryActionSelect";
import type { CategoryValidation, CategoryValidationFilter } from "../types";
import { cn } from "@/shared/lib/cn";

const summaryStyles: Record<
  CategoryValidationFilter,
  { valueClass: string; activeBorder: string }
> = {
  toValidate: { valueClass: "text-yellow", activeBorder: "border-yellow" },
  classified: { valueClass: "text-purple", activeBorder: "border-purple" },
  manuallyValidated: { valueClass: "text-green", activeBorder: "border-green" },
  lowConfidence: { valueClass: "text-muted-foreground", activeBorder: "border-border" },
  unclassified: { valueClass: "text-muted-foreground", activeBorder: "border-border" },
};

export function CategoryValidationPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.acts.categoryValidation;
  const resultLabels = labels.results;
  const [items, setItems] = useState<CategoryValidation[]>(categoryValidations);
  const [draftHospital, setDraftHospital] = useState("");
  const [draftFilter, setDraftFilter] = useState<CategoryValidationFilter>("toValidate");
  const [draftCategory, setDraftCategory] = useState("");
  const [draftSearch, setDraftSearch] = useState("");
  const [appliedHospital, setAppliedHospital] = useState("");
  const [appliedFilter, setAppliedFilter] = useState<CategoryValidationFilter>("toValidate");
  const [appliedCategory, setAppliedCategory] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const summaryCards = [
    { key: "toValidate" as const, value: categoryValidationStats.toValidate },
    { key: "classified" as const, value: categoryValidationStats.classified },
    { key: "manuallyValidated" as const, value: categoryValidationStats.manuallyValidated },
    { key: "lowConfidence" as const, value: categoryValidationStats.lowConfidence },
    { key: "unclassified" as const, value: categoryValidationStats.unclassified },
  ];

  const applyFilters = () => {
    setAppliedHospital(draftHospital);
    setAppliedFilter(draftFilter);
    setAppliedCategory(draftCategory);
    setAppliedSearch(draftSearch);
  };

  const handleSummaryClick = (filter: CategoryValidationFilter) => {
    setDraftFilter(filter);
    setAppliedFilter(filter);
  };

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const hospitalOption = categoryValidationHospitalOptions.find((option) => option.value === appliedHospital);
      const byHospital = appliedHospital
        ? item.hospital.toLowerCase().includes((hospitalOption?.label ?? "").toLowerCase())
        : true;
      const byFilter = item.filterStatus === appliedFilter;
      const categoryOption = categoryValidationCategoryOptions.find((option) => option.value === appliedCategory);
      const byCategory = appliedCategory
        ? item.proposedCategory.toLowerCase().includes((categoryOption?.label ?? "").toLowerCase())
        : true;
      const bySearch = appliedSearch
        ? `${item.code} ${item.label}`.toLowerCase().includes(appliedSearch.toLowerCase())
        : true;
      return byHospital && byFilter && byCategory && bySearch;
    });
  }, [items, appliedHospital, appliedFilter, appliedCategory, appliedSearch]);

  const handleCategoryChange = (id: string, selectedCategory: string) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, selectedCategory } : item)),
    );
  };

  const handleConfirm = (id: string, status: "manuallyValidated" | "classified") => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, filterStatus: status } : item)),
    );
  };

  const handleExportCsv = () => {
    const rows = [
      Object.values(resultLabels.columns).join(","),
      ...filtered.map((item) =>
        [
          item.hospital,
          item.code,
          item.label,
          item.proposedCategory,
          `${item.confidence}% (${resultLabels.confidenceSource[item.confidenceSource]})`,
        ]
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(","),
      ),
    ];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "validation-categories.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const resultsCount = appliedFilter === "toValidate" ? categoryValidationStats.toValidate : filtered.length;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.nav.hospitalActs, href: "/dashboard/acts/by-hospital" },
          { label: labels.title },
        ]}
      />

      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground">{labels.title}</h1>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {summaryCards.map((card) => {
          const style = summaryStyles[card.key];
          const isActive = appliedFilter === card.key;

          return (
            <button
              key={card.key}
              type="button"
              onClick={() => handleSummaryClick(card.key)}
              className={cn(
                "card-shadow rounded-2xl border bg-card p-4 text-left transition-colors hover:bg-card-muted/30",
                isActive ? style.activeBorder : "border-border",
              )}
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{labels.summary[card.key]}</p>
              <p className={cn("mt-2 text-2xl font-bold", style.valueClass)}>
                {card.value.toLocaleString("fr-FR")}
              </p>
            </button>
          );
        })}
      </div>

      <div className="theme-card mb-5 p-5">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:items-end">
          <FormField label={labels.fields.hospital}>
            <select
              value={draftHospital}
              onChange={(event) => setDraftHospital(event.target.value)}
              className={selectClass}
            >
              {categoryValidationHospitalOptions.map((option) => (
                <option key={option.value || "all"} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label={labels.fields.filter}>
            <select
              value={draftFilter}
              onChange={(event) => setDraftFilter(event.target.value as CategoryValidationFilter)}
              className={selectClass}
            >
              {categoryValidationFilterOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label={labels.fields.currentCategory}>
            <select
              value={draftCategory}
              onChange={(event) => setDraftCategory(event.target.value)}
              className={selectClass}
            >
              {categoryValidationCategoryOptions.map((option) => (
                <option key={option.value || "all"} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label={labels.fields.search}>
            <input
              value={draftSearch}
              onChange={(event) => setDraftSearch(event.target.value)}
              placeholder={labels.searchPlaceholder}
              className={inputClass}
            />
          </FormField>

          <button
            type="button"
            onClick={applyFilters}
            className="h-10 rounded-lg bg-primary px-5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            {labels.applyFilter}
          </button>
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
          >
            <Download size={15} />
            {labels.exportCsv}
          </button>
        </div>
      </div>

      <div className="theme-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-foreground">{resultLabels.title}</h2>
            <span className="flex h-6 min-w-6 items-center justify-center rounded-md bg-purple-soft px-2 text-xs font-semibold text-purple">
              {resultsCount}
            </span>
          </div>
          <p className="text-sm text-muted">{resultLabels.hint}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px]">
            <thead>
              <tr className="border-b border-border bg-card-muted/50">
                {Object.values(resultLabels.columns).map((header) => (
                  <th
                    key={header}
                    className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-border last:border-0 hover:bg-card-muted/30">
                  <td className="px-4 py-3 text-sm text-foreground">{item.hospital}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-pink">{item.code}</td>
                  <td className="px-4 py-3 text-sm font-medium uppercase text-foreground">{item.label}</td>
                  <td className="px-4 py-3">
                    <span
                      title={item.proposedCategory}
                      className="inline-flex max-w-[240px] items-center gap-2 rounded-md bg-card-muted px-2.5 py-1.5 text-[10px] font-semibold uppercase leading-snug text-muted-foreground"
                    >
                      <UserRound size={12} className="shrink-0" />
                      <span className="line-clamp-2">{item.proposedCategory}</span>
                      <AlertTriangle size={12} className="shrink-0 text-yellow" />
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground">
                    {item.confidence}% ({resultLabels.confidenceSource[item.confidenceSource]})
                  </td>
                  <td className="px-4 py-3">
                    {item.filterStatus === "toValidate" || item.filterStatus === "lowConfidence" ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <CategoryActionSelect
                          value={item.selectedCategory}
                          onChange={(selectedCategory) => handleCategoryChange(item.id, selectedCategory)}
                        />
                        <button
                          type="button"
                          onClick={() => handleConfirm(item.id, "manuallyValidated")}
                          className="inline-flex h-9 items-center rounded-lg bg-primary px-3 text-xs font-semibold text-white transition-colors hover:bg-primary/90"
                        >
                          {resultLabels.ok}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleConfirm(item.id, "classified")}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-teal/50 text-teal transition-colors hover:bg-teal-soft"
                        >
                          <Check size={14} />
                        </button>
                      </div>
                    ) : (
                      <span className="text-sm text-muted">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
