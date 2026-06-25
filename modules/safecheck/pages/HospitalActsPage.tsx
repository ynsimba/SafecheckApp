"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bot,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  Info,
  List,
  RefreshCw,
  RotateCcw,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { StatusBadge } from "../components/StatusBadge";
import { inputClass, selectClass } from "../components/FormField";
import { hospitalActsSummaries, getHospitalActDetails } from "../data";
import { HospitalActsModal } from "../components/HospitalActsModal";
import type { HospitalActsSummary } from "../types";

export function HospitalActsPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.acts.hospitalActs;
  const [topSearch, setTopSearch] = useState("");
  const [tableSearch, setTableSearch] = useState("");
  const [pageSize, setPageSize] = useState(25);
  const [page, setPage] = useState(1);
  const [selectedHospital, setSelectedHospital] = useState<HospitalActsSummary | null>(null);

  const filtered = useMemo(() => {
    return hospitalActsSummaries.filter((item) => {
      const haystack = item.hospital.toLowerCase();
      const byTopSearch = topSearch ? haystack.includes(topSearch.toLowerCase()) : true;
      const byTableSearch = tableSearch ? haystack.includes(tableSearch.toLowerCase()) : true;
      return byTopSearch && byTableSearch;
    });
  }, [topSearch, tableSearch]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = filtered.length === 0 ? 0 : (currentPage - 1) * pageSize;
  const pageData = filtered.slice(start, start + pageSize);
  const from = filtered.length === 0 ? 0 : start + 1;
  const to = Math.min(start + pageSize, filtered.length);

  const resetFilters = () => {
    setTopSearch("");
    setTableSearch("");
    setPage(1);
  };

  const handleExportCsv = () => {
    const rows = [
      [labels.columns.hospital, labels.columns.actCount].join(","),
      ...filtered.map((item) =>
        [`"${item.hospital.replaceAll('"', '""')}"`, item.actCount].join(","),
      ),
    ];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "actes-par-hopital.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.nav.acts },
          { label: labels.title },
        ]}
      />

      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground">{labels.title}</h1>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <Link
          href="/dashboard/acts/category-validation"
          className="inline-flex items-center gap-2 rounded-lg bg-yellow px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-yellow/90"
        >
          <Check size={15} />
          {labels.actions.validateCategories}
        </Link>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-primary bg-card px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary-soft"
        >
          <List size={15} />
          {labels.actions.rulesAllGrids}
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
        >
          <Bot size={15} />
          {labels.actions.aiAllGrids}
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
        >
          <RefreshCw size={15} />
          {labels.actions.reclassifyAi}
        </button>
      </div>

      <div className="mb-5 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary-soft px-4 py-3">
        <Info size={18} className="mt-0.5 shrink-0 text-primary" />
        <p className="text-sm leading-relaxed text-foreground">{labels.infoBanner}</p>
      </div>

      <div className="theme-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
          <input
            value={topSearch}
            onChange={(event) => {
              setTopSearch(event.target.value);
              setPage(1);
            }}
            placeholder={labels.searchPlaceholder}
            className={`${inputClass} w-full max-w-sm`}
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
            >
              <Download size={15} />
              {labels.exportCsv}
            </button>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-card-muted"
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
          <div className="flex items-center gap-2 text-sm text-muted">
            <span>{t.safecheck.show}</span>
            <select
              value={pageSize}
              onChange={(event) => {
                setPageSize(Number(event.target.value));
                setPage(1);
              }}
              className={selectClass}
            >
              {[10, 25, 50].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <span>{t.safecheck.entries}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted">{t.safecheck.searchLabel}</span>
            <input
              value={tableSearch}
              onChange={(event) => {
                setTableSearch(event.target.value);
                setPage(1);
              }}
              className="h-8 rounded-md border border-border bg-card px-3 text-sm outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-border bg-card-muted/50">
                {Object.values(labels.columns).map((header) => (
                  <th
                    key={header}
                    className="px-4 py-3 text-left text-[11px] font-semibold tracking-wide text-muted"
                  >
                    <span className="inline-flex items-center gap-1 uppercase">
                      {header}
                      <span className="flex flex-col">
                        <ChevronUp size={10} className="-mb-1" />
                        <ChevronDown size={10} />
                      </span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageData.map((item) => (
                <tr key={item.id} className="border-b border-border last:border-0 hover:bg-card-muted/30">
                  <td className="px-4 py-3 text-sm font-medium text-foreground">{item.hospital}</td>
                  <td className="px-4 py-3">
                    {item.actCount > 0 ? (
                      <StatusBadge variant="success">
                        {labels.actsCount.replace("{count}", String(item.actCount))}
                      </StatusBadge>
                    ) : (
                      <span className="text-sm text-muted">{labels.noActsConfigured}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {item.actCount > 0 ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedHospital(item)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary-soft px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                        >
                          <List size={13} />
                          {labels.view}
                        </button>
                        <button
                          type="button"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border text-primary transition-colors hover:bg-card-muted"
                        >
                          <Bot size={14} />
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

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-4">
          <p className="text-sm text-muted">
            {labels.pagination
              .replace("{from}", String(from))
              .replace("{to}", String(to))
              .replace("{total}", String(filtered.length))}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={currentPage === 1}
              className="rounded-lg border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-card-muted disabled:cursor-not-allowed disabled:opacity-40"
            >
              {labels.previous}
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                className={`rounded-lg border px-3 py-1.5 text-sm ${
                  pageNumber === currentPage
                    ? "border-primary bg-primary text-white"
                    : "border-border text-muted-foreground hover:bg-card-muted"
                }`}
              >
                {pageNumber}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              disabled={currentPage === totalPages}
              className="rounded-lg border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-card-muted disabled:cursor-not-allowed disabled:opacity-40"
            >
              {labels.next}
            </button>
          </div>
        </div>
      </div>

      {selectedHospital && (
        <HospitalActsModal
          hospitalName={selectedHospital.hospital}
          acts={getHospitalActDetails(selectedHospital.id)}
          onClose={() => setSelectedHospital(null)}
        />
      )}
    </>
  );
}
