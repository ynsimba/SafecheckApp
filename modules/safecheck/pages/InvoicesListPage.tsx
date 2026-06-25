"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Download,
  Eye,
  MoreVertical,
  RotateCcw,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { usePageActions } from "@/shared/hooks/usePageActions";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { listActionRoutes } from "../navigation/dashboardRoutes";
import { FilterCard } from "../components/FilterCard";
import { StatusBadge } from "../components/StatusBadge";
import { FormField, inputClass, selectClass } from "../components/FormField";
import {
  invoiceCompanyFilterOptions,
  invoiceHospitalFilterOptions,
  invoices,
} from "../data";
import type { Invoice, InvoiceStatus } from "../types";

export type InvoiceListVariant = "all" | "pending" | "approved" | "rejected";

type InvoicesListPageProps = {
  variant: InvoiceListVariant;
};

function formatAmount(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

function parseInvoiceDate(date: string): Date {
  const [day, month, year] = date.split("/").map(Number);
  return new Date(year, month - 1, day);
}

function parseInputDate(value: string): Date | null {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

const variantStatusMap: Record<Exclude<InvoiceListVariant, "all">, InvoiceStatus> = {
  pending: "pending",
  approved: "approved",
  rejected: "rejected",
};

export function InvoicesListPage({ variant }: InvoicesListPageProps) {
  const { t } = useTranslation();
  const labels = t.safecheck.invoices.list;
  const pageMeta = labels.variants[variant];
  const { exportTable, navigate } = usePageActions();

  const [topSearch, setTopSearch] = useState("");
  const [tableSearch, setTableSearch] = useState("");
  const [pageSize, setPageSize] = useState(25);
  const [page, setPage] = useState(1);

  const [draftDateFrom, setDraftDateFrom] = useState("");
  const [draftDateTo, setDraftDateTo] = useState("");
  const [draftHospital, setDraftHospital] = useState("");
  const [draftCompany, setDraftCompany] = useState("");

  const [appliedDateFrom, setAppliedDateFrom] = useState("");
  const [appliedDateTo, setAppliedDateTo] = useState("");
  const [appliedHospital, setAppliedHospital] = useState("");
  const [appliedCompany, setAppliedCompany] = useState("");

  const applyFilters = () => {
    setAppliedDateFrom(draftDateFrom);
    setAppliedDateTo(draftDateTo);
    setAppliedHospital(draftHospital);
    setAppliedCompany(draftCompany);
    setPage(1);
  };

  const resetFilters = () => {
    setTopSearch("");
    setTableSearch("");
    setDraftDateFrom("");
    setDraftDateTo("");
    setDraftHospital("");
    setDraftCompany("");
    setAppliedDateFrom("");
    setAppliedDateTo("");
    setAppliedHospital("");
    setAppliedCompany("");
    setPage(1);
  };

  const filtered = useMemo(() => {
    const fromDate = parseInputDate(appliedDateFrom);
    const toDate = parseInputDate(appliedDateTo);
    if (toDate) {
      toDate.setHours(23, 59, 59, 999);
    }

    return invoices.filter((invoice) => {
      const haystack =
        `${invoice.reference} ${invoice.hospital} ${invoice.company} ${invoice.period}`.toLowerCase();
      const invoiceDate = parseInvoiceDate(invoice.submittedDate);

      const byVariant = variant === "all" ? true : invoice.status === variantStatusMap[variant];
      const byTopSearch = topSearch ? haystack.includes(topSearch.toLowerCase()) : true;
      const byTableSearch = tableSearch ? haystack.includes(tableSearch.toLowerCase()) : true;
      const byDateFrom = fromDate ? invoiceDate >= fromDate : true;
      const byDateTo = toDate ? invoiceDate <= toDate : true;
      const byHospital = appliedHospital ? invoice.hospital === appliedHospital : true;
      const byCompany = appliedCompany ? invoice.company === appliedCompany : true;

      return byVariant && byTopSearch && byTableSearch && byDateFrom && byDateTo && byHospital && byCompany;
    });
  }, [
    variant,
    topSearch,
    tableSearch,
    appliedDateFrom,
    appliedDateTo,
    appliedHospital,
    appliedCompany,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = filtered.length === 0 ? 0 : (currentPage - 1) * pageSize;
  const pageData = filtered.slice(start, start + pageSize);

  const handleExportCsv = () => {
    exportTable(
      `factures-${variant}.csv`,
      Object.values(labels.columns),
      filtered.map((invoice) => [
        invoice.reference,
        invoice.hospital,
        invoice.company,
        formatAmount(invoice.amount),
        invoice.period,
        invoice.submittedDate,
        `${invoice.delayDays}j`,
        labels.statuses[invoice.status],
      ]),
    );
  };

  const getStatusBadge = (status: InvoiceStatus) => {
    if (status === "approved") {
      return <StatusBadge variant="success">{labels.statuses.approved}</StatusBadge>;
    }
    if (status === "rejected") {
      return <StatusBadge variant="danger">{labels.statuses.rejected}</StatusBadge>;
    }
    return <StatusBadge variant="warning">{labels.statuses.pending}</StatusBadge>;
  };

  const columns = [
    labels.columns.reference,
    labels.columns.hospital,
    labels.columns.company,
    labels.columns.amount,
    labels.columns.period,
    labels.columns.submittedDate,
    labels.columns.delay,
    labels.columns.status,
    labels.columns.actions,
  ];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.nav.structure },
          { label: t.safecheck.nav.invoices },
          { label: pageMeta.title },
        ]}
      />

      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground">{pageMeta.title}</h1>
        {pageMeta.subtitle && <p className="mt-1 text-sm text-muted">{pageMeta.subtitle}</p>}
      </div>

      <div className="theme-card mb-5">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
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
            <span className="flex h-8 min-w-8 items-center justify-center rounded-md bg-purple-soft px-2 text-sm font-semibold text-purple">
              {filtered.length}
            </span>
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
              aria-label={t.safecheck.reset}
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>
      </div>

      <FilterCard title={t.safecheck.filters} onFilter={applyFilters} onReset={resetFilters}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <FormField label={labels.fields.dateFrom} hint={labels.fields.dateFromHint}>
            <input
              type="date"
              value={draftDateFrom}
              onChange={(event) => setDraftDateFrom(event.target.value)}
              className={inputClass}
            />
          </FormField>
          <FormField label={labels.fields.dateTo} hint={labels.fields.dateToHint}>
            <input
              type="date"
              value={draftDateTo}
              onChange={(event) => setDraftDateTo(event.target.value)}
              className={inputClass}
            />
          </FormField>
          <FormField label={labels.fields.hospital}>
            <select
              value={draftHospital}
              onChange={(event) => setDraftHospital(event.target.value)}
              className={selectClass}
            >
              {invoiceHospitalFilterOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.value ? option.label : labels.fields.allHospitals}
                </option>
              ))}
            </select>
          </FormField>
          <FormField label={labels.fields.company}>
            <select
              value={draftCompany}
              onChange={(event) => setDraftCompany(event.target.value)}
              className={selectClass}
            >
              {invoiceCompanyFilterOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.value ? option.label : labels.fields.allCompanies}
                </option>
              ))}
            </select>
          </FormField>
        </div>
      </FilterCard>

      <div className="theme-card">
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
              {[10, 25, 50, 100].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <span>entrées</span>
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
          <table className="w-full min-w-[1100px]">
            <thead>
              <tr className="border-b border-border bg-card-muted/50">
                {columns.map((header) => (
                  <th
                    key={header}
                    className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted"
                  >
                    <span className="inline-flex items-center gap-1">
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
              {pageData.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-b border-border last:border-0 hover:bg-card-muted/30"
                >
                  <td className="px-4 py-3 text-sm font-semibold text-foreground">{invoice.reference}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{invoice.hospital}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{invoice.company}</td>
                  <td className="px-4 py-3 text-sm font-medium text-foreground">
                    {formatAmount(invoice.amount)}
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground">{invoice.period}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{invoice.submittedDate}</td>
                  <td className="px-4 py-3 text-sm font-bold text-pink">{invoice.delayDays}j</td>
                  <td className="px-4 py-3">{getStatusBadge(invoice.status)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => navigate(listActionRoutes.invoiceView)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-teal/40 text-teal transition-colors hover:bg-teal-soft"
                        aria-label={labels.view}
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        type="button"
                        className="inline-flex h-8 items-center gap-0.5 rounded-lg border border-border px-2 text-muted-foreground transition-colors hover:bg-card-muted"
                      >
                        <MoreVertical size={14} />
                        <ChevronDown size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {pageData.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-4 py-10 text-center text-sm text-muted">
                    {labels.empty}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-4 text-sm text-muted">
          <span>
            Affichage de {filtered.length === 0 ? 0 : start + 1} à{" "}
            {Math.min(start + pageSize, filtered.length)} sur {filtered.length} entrées
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-border px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Précédente
            </button>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-lg border border-border px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Suivante
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
