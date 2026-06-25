"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronUp,
  Download,
  Info,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { inputClass, selectClass } from "../components/FormField";
import {
  deleteStandardActCode,
  exportStandardActCodesCsv,
  loadStandardActCodes,
} from "../standardActCodesStorage";
import type { StandardActCode } from "../types";

export function StandardActCodesPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.acts.standardCodes;
  const pathname = usePathname();
  const [topSearch, setTopSearch] = useState("");
  const [tableSearch, setTableSearch] = useState("");
  const [pageSize, setPageSize] = useState(25);
  const [page, setPage] = useState(1);
  const [acts, setActs] = useState<StandardActCode[]>([]);

  useEffect(() => {
    setActs(loadStandardActCodes());
  }, [pathname]);

  const filtered = useMemo(() => {
    return acts.filter((act) => {
      const haystack = `${act.code} ${act.label} ${act.category} ${act.specialty} ${act.description}`.toLowerCase();
      const byTopSearch = topSearch ? haystack.includes(topSearch.toLowerCase()) : true;
      const byTableSearch = tableSearch ? haystack.includes(tableSearch.toLowerCase()) : true;
      return byTopSearch && byTableSearch;
    });
  }, [acts, topSearch, tableSearch]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const pageData = filtered.slice(start, start + pageSize);

  const resetFilters = () => {
    setTopSearch("");
    setTableSearch("");
    setPage(1);
    setActs(loadStandardActCodes());
  };

  const handleDelete = (id: string) => {
    if (!window.confirm(labels.deleteConfirm)) return;
    setActs(deleteStandardActCode(acts, id));
  };

  const handleExportCsv = () => {
    exportStandardActCodesCsv(filtered, {
      code: labels.columns.code,
      name: labels.columns.name,
      category: labels.columns.category,
      specialty: labels.columns.specialty,
      description: labels.columns.description,
    });
  };

  const renderCell = (value: string) => value || "—";

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.nav.acts },
          { label: labels.title },
        ]}
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-bold text-foreground">{labels.title}</h1>
        <Link
          href="/dashboard/acts/standard-codes/create"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
        >
          <Plus size={16} />
          {labels.add}
        </Link>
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
          <table className="w-full min-w-[980px]">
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
              {pageData.map((act) => (
                <tr key={act.id} className="border-b border-border last:border-0 hover:bg-card-muted/30">
                  <td className="px-4 py-3 text-sm text-foreground">{act.code}</td>
                  <td className="px-4 py-3 text-sm font-bold uppercase text-foreground">{act.label}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{act.category}</td>
                  <td className="px-4 py-3 text-sm text-muted">{renderCell(act.specialty)}</td>
                  <td className="px-4 py-3 text-sm text-muted">{renderCell(act.description)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/dashboard/acts/standard-codes/${act.id}/edit`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded border border-yellow/50 bg-yellow/10 text-yellow hover:bg-yellow-soft"
                      >
                        <Pencil size={13} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(act.id)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded border border-pink/50 bg-pink/10 text-pink hover:bg-pink-soft"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-end gap-2 border-t border-border px-5 py-4">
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
          </div>
        )}
      </div>
    </>
  );
}
