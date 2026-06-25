"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, Download, MoreVertical, Plus } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { usePageActions } from "@/shared/hooks/usePageActions";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FilterCard } from "../components/FilterCard";
import { FormField, inputClass, selectClass } from "../components/FormField";
import { StatusBadge } from "../components/StatusBadge";
import { userAccounts, userRoleOptions } from "../data";

export function UsersPage() {
  const { t } = useTranslation();
  const { exportTable } = usePageActions();
  const [roleFilter, setRoleFilter] = useState("");
  const [nameFilter, setNameFilter] = useState("");
  const [emailFilter, setEmailFilter] = useState("");
  const [tableSearch, setTableSearch] = useState("");
  const [pageSize, setPageSize] = useState(25);
  const [page, setPage] = useState(1);

  const labels = t.safecheck.usersPage;

  const filtered = useMemo(() => {
    return userAccounts.filter((account) => {
      const matchRole = roleFilter ? account.role === roleFilter : true;
      const matchName = nameFilter
        ? account.name.toLowerCase().includes(nameFilter.toLowerCase())
        : true;
      const matchEmail = emailFilter
        ? account.email.toLowerCase().includes(emailFilter.toLowerCase())
        : true;
      const matchTable = tableSearch
        ? `${account.id} ${account.name} ${account.email}`.toLowerCase().includes(tableSearch.toLowerCase())
        : true;
      return matchRole && matchName && matchEmail && matchTable;
    });
  }, [roleFilter, nameFilter, emailFilter, tableSearch]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const pageData = filtered.slice(start, start + pageSize);

  const handleExport = () => {
    exportTable(
      "utilisateurs.csv",
      ["ID", "Nom", "Email", "Rôle"],
      filtered.map((account) => [
        account.id,
        account.name,
        account.email,
        account.role,
      ]),
    );
  };

  const roleVariant: Record<"hospital" | "admin" | "auditor" | "enterprise", "success" | "danger" | "info" | "purple"> = {
    hospital: "success",
    admin: "danger",
    auditor: "info",
    enterprise: "purple",
  };

  return (
    <>
      <Breadcrumbs items={[{ label: t.safecheck.nav.users }]} />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-foreground">{labels.title}</h1>
        <Link
          href="/dashboard/users/create"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
        >
          <Plus size={16} />
          {labels.addUser}
        </Link>
      </div>

      <FilterCard
        title={t.safecheck.filters}
        onFilter={() => undefined}
        onReset={() => {
          setRoleFilter("");
          setNameFilter("");
          setEmailFilter("");
          setTableSearch("");
          setPage(1);
        }}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <FormField label={labels.filters.role}>
            <select
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
              className={selectClass}
            >
              <option value="">{labels.filters.allRoles}</option>
              {userRoleOptions
                .filter((option) => option.value)
                .map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
            </select>
          </FormField>

          <FormField label={labels.filters.username}>
            <input
              value={nameFilter}
              onChange={(event) => setNameFilter(event.target.value)}
              placeholder={labels.filters.usernamePlaceholder}
              className={inputClass}
            />
          </FormField>

          <FormField label={labels.filters.email}>
            <input
              value={emailFilter}
              onChange={(event) => setEmailFilter(event.target.value)}
              placeholder={labels.filters.emailPlaceholder}
              className={inputClass}
            />
          </FormField>
        </div>
      </FilterCard>

      <div className="theme-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
          <input
            value={tableSearch}
            onChange={(event) => {
              setTableSearch(event.target.value);
              setPage(1);
            }}
            placeholder={labels.table.searchPlaceholder}
            className="h-10 w-full max-w-xs rounded-lg border border-border bg-card px-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
          />
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
          >
            <Download size={15} />
            {labels.exportCsv}
          </button>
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
              className="rounded-md border border-border bg-card px-2 py-1 text-sm text-foreground"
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
          <table className="w-full min-w-[850px]">
            <thead>
              <tr className="border-b border-border bg-card-muted/50">
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted">{labels.table.columns.id}</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted">{labels.table.columns.name}</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted">{labels.table.columns.email}</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted">{labels.table.columns.role}</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted">{labels.table.columns.photo}</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted">{labels.table.columns.actions}</th>
              </tr>
            </thead>
            <tbody>
              {pageData.map((user) => (
                <tr key={user.id} className="border-b border-border last:border-0 hover:bg-card-muted/30">
                  <td className="px-4 py-3 text-sm font-semibold text-foreground">#{user.id}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{user.name}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{user.email}</td>
                  <td className="px-4 py-3">
                    <StatusBadge variant={roleVariant[user.role]}>
                      {labels.roles[user.role]}
                    </StatusBadge>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-soft text-xs font-semibold text-purple">
                      {user.initial}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-border px-2 text-muted-foreground transition-colors hover:bg-card-muted"
                    >
                      <MoreVertical size={14} />
                      <ChevronDown size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-border px-5 py-4">
          {Array.from({ length: Math.min(2, totalPages) }, (_, index) => index + 1).map((pageNumber) => (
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
      </div>
    </>
  );
}
