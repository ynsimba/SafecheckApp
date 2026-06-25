"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Eye,
  FileSpreadsheet,
  FileText,
  MoreVertical,
  Pencil,
  RotateCcw,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { usePageActions } from "@/shared/hooks/usePageActions";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { listActionRoutes } from "../navigation/dashboardRoutes";
import { inputClass } from "../components/FormField";
import { invoices } from "../data";

type InvoiceActionsMenuProps = {
  isOpen: boolean;
  labels: { view: string; edit: string };
  onToggle: () => void;
  onClose: () => void;
  onView: () => void;
  onEdit: () => void;
};

function InvoiceActionsMenu({ isOpen, labels, onToggle, onClose, onView, onEdit }: InvoiceActionsMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-card-muted"
      >
        <MoreVertical size={14} />
      </button>

      {isOpen && (
        <div className="card-shadow absolute right-0 top-full z-50 mt-1 min-w-[140px] overflow-hidden rounded-xl border border-border bg-card p-1.5">
          <button
            type="button"
            onClick={() => {
              onView();
              onClose();
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-card-muted"
          >
            <Eye size={14} className="text-teal" />
            {labels.view}
          </button>
          <button
            type="button"
            onClick={() => {
              onEdit();
              onClose();
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-card-muted"
          >
            <Pencil size={14} className="text-primary" />
            {labels.edit}
          </button>
        </div>
      )}
    </div>
  );
}

export function ApprovedInvoicesPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.invoices.approved;
  const { exportTable, printPage, navigate } = usePageActions();

  const [search, setSearch] = useState("");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return invoices
      .filter((invoice) => invoice.status === "approved")
      .filter((invoice) => {
        if (!search) return true;
        const haystack =
          `${invoice.displayId} ${invoice.hospital} ${invoice.company} ${invoice.reference} ${invoice.fileName}`.toLowerCase();
        return haystack.includes(search.toLowerCase());
      });
  }, [search]);

  const columns = [
    labels.columns.id,
    labels.columns.provider,
    labels.columns.company,
    labels.columns.invoice,
    labels.columns.status,
    labels.columns.createdAt,
    labels.columns.actions,
  ];

  const handleExportExcel = () => {
    exportTable(
      "factures-approuvees.csv",
      [
        labels.columns.id,
        labels.columns.provider,
        labels.columns.company,
        labels.columns.invoice,
        labels.columns.status,
        labels.columns.createdAt,
      ],
      filtered.map((invoice) => [
        String(invoice.displayId),
        invoice.hospital,
        invoice.company,
        invoice.fileName,
        labels.status,
        invoice.createdAt,
      ]),
    );
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.nav.invoices },
          { label: labels.title },
        ]}
      />

      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground">{labels.title}</h1>
      </div>

      <div className="theme-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={labels.searchPlaceholder}
            className={`${inputClass} w-full max-w-sm`}
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportExcel}
              className="inline-flex items-center gap-2 rounded-lg bg-green px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-green/90"
            >
              <FileSpreadsheet size={15} />
              {labels.exportExcel}
            </button>
            <button
              type="button"
              onClick={printPage}
              className="inline-flex items-center gap-2 rounded-lg bg-pink px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-pink/90"
            >
              <FileText size={15} />
              {labels.exportPdf}
            </button>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-card-muted"
              aria-label={t.safecheck.reset}
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px]">
            <thead>
              <tr className="border-b border-border bg-card-muted/50">
                {columns.map((header) => (
                  <th
                    key={header}
                    className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted"
                  >
                    <span className="inline-flex items-center gap-1">
                      {header}
                      {header !== labels.columns.actions && (
                        <span className="flex flex-col">
                          <ChevronUp size={10} className="-mb-1" />
                          <ChevronDown size={10} />
                        </span>
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((invoice, index) => (
                <tr
                  key={invoice.id}
                  className={`border-b border-border last:border-0 hover:bg-card-muted/30 ${
                    index % 2 === 1 ? "bg-card-muted/20" : "bg-card"
                  }`}
                >
                  <td className="px-4 py-3 text-sm font-medium text-foreground">
                    {invoice.displayId}
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground">{invoice.hospital}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{invoice.company}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      {labels.download}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-md bg-green px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                      {labels.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground">{invoice.createdAt}</td>
                  <td className="px-4 py-3">
                    <InvoiceActionsMenu
                      isOpen={openMenuId === invoice.id}
                      labels={labels.actions}
                      onToggle={() =>
                        setOpenMenuId((current) =>
                          current === invoice.id ? null : invoice.id,
                        )
                      }
                      onClose={() => setOpenMenuId(null)}
                      onView={() => navigate(listActionRoutes.invoiceView)}
                      onEdit={() => navigate(listActionRoutes.invoiceEdit)}
                    />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-16 text-center text-sm text-muted">
                    {labels.empty}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
