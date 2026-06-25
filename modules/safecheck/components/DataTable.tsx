"use client";

import { ChevronUp, ChevronDown, MoreVertical } from "lucide-react";
import type { TableColumn } from "../types";
import { useTranslation } from "@/shared/providers/LanguageProvider";

type DataTableProps<T> = {
  columns: TableColumn<T>[];
  data: T[];
  title?: string;
  count?: number;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  pageSize?: number;
  onPageSizeChange?: (size: number) => void;
};

export function DataTable<T extends { id: string }>({
  columns,
  data,
  title,
  count,
  searchValue = "",
  onSearchChange,
  pageSize = 10,
  onPageSizeChange,
}: DataTableProps<T>) {
  const { t } = useTranslation();

  return (
    <div className="theme-card theme-card-static">
      {(title || count !== undefined) && (
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          {title && <h3 className="text-sm font-semibold text-foreground">{title}</h3>}
          {count !== undefined && (
            <span className="text-xs text-muted">
              {count} {t.safecheck.items}
            </span>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
        <div className="flex items-center gap-2 text-sm text-muted">
          <span>{t.safecheck.show}</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange?.(Number(e.target.value))}
            className="rounded-md border border-border bg-card px-2 py-1 text-sm text-foreground"
          >
            {[10, 25, 50].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <span>{t.safecheck.entries}</span>
        </div>
        {onSearchChange && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted">{t.safecheck.searchLabel}</span>
            <input
              type="text"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              className="h-8 rounded-md border border-border bg-card px-3 text-sm outline-none focus:border-primary"
            />
          </div>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="safecheck-table w-full min-w-[800px]">
          <thead>
            <tr className="border-b border-border bg-card-muted/50">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted"
                >
                  <span className="flex items-center gap-1">
                    {col.header}
                    {col.sortable && (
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
            {data.map((row) => (
              <tr key={row.id} className="border-b border-border last:border-0 hover:bg-card-muted/30">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 text-sm text-foreground">
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ActionMenu() {
  return (
    <button
      type="button"
      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-card-muted hover:text-foreground"
    >
      <MoreVertical size={16} />
    </button>
  );
}

export function TableActions({ onView, onEdit, onDelete }: {
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  return (
    <div className="flex items-center gap-1">
      {onView && (
        <button
          type="button"
          onClick={onView}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal/30 text-teal hover:bg-teal-soft"
        >
          👁
        </button>
      )}
      {onEdit && (
        <button
          type="button"
          onClick={onEdit}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 text-primary hover:bg-primary-soft"
        >
          ✏️
        </button>
      )}
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-yellow/50 text-yellow hover:bg-yellow-soft"
        >
          ✕
        </button>
      )}
    </div>
  );
}
