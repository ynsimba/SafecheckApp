import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Download,
  Plus,
  Printer,
  RotateCcw,
  Search,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { usePageActions } from "@/shared/hooks/usePageActions";
import { sortByColumn, useTableSort } from "@/shared/hooks/useTableSort";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { SortableTableHead } from "../components/SortableTableHead";
import { StatusBadge } from "../components/StatusBadge";
import { FormField, inputClass, selectClass } from "../components/FormField";
import { employees, companyOptions, provinceOptions, branchOptions, statusOptions } from "../data";

export function EmployeesPage() {
  const { t } = useTranslation();
  const { exportTable, printPage } = usePageActions();
  const [topSearch, setTopSearch] = useState("");
  const [companyFilter, setCompanyFilter] = useState("");
  const [provinceFilter, setProvinceFilter] = useState("");
  const [branchFilter, setBranchFilter] = useState("");
  const [systemIdFilter, setSystemIdFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [tableSearch, setTableSearch] = useState("");
  const [pageSize, setPageSize] = useState(25);
  const [page, setPage] = useState(1);
  const { sortKey, sortDirection, toggleSort } = useTableSort("name", "asc");

  const handleSort = (key: string) => {
    toggleSort(key);
    setPage(1);
  };

  const filtered = useMemo(() => {
    return employees.filter((employee) => {
      const byTopSearch = topSearch
        ? `${employee.name} ${employee.systemId} ${employee.company}`
            .toLowerCase()
            .includes(topSearch.toLowerCase())
        : true;
      const byCompany = companyFilter
        ? employee.company.toLowerCase().includes(companyFilter.toLowerCase())
        : true;
      const byProvince = provinceFilter
        ? employee.province.toLowerCase().includes(provinceFilter.toLowerCase())
        : true;
      const byBranch = branchFilter
        ? employee.branch.toLowerCase().includes(branchFilter.toLowerCase())
        : true;
      const bySystemId = systemIdFilter
        ? employee.systemId.toLowerCase().includes(systemIdFilter.toLowerCase())
        : true;
      const byStatus = statusFilter ? employee.status === statusFilter : true;
      const byTableSearch = tableSearch
        ? `${employee.name} ${employee.systemId} ${employee.companyMatricule} ${employee.company}`
            .toLowerCase()
            .includes(tableSearch.toLowerCase())
        : true;

      return byTopSearch && byCompany && byProvince && byBranch && bySystemId && byStatus && byTableSearch;
    });
  }, [topSearch, companyFilter, provinceFilter, branchFilter, systemIdFilter, statusFilter, tableSearch]);

  const sorted = useMemo(
    () =>
      sortByColumn(filtered, sortKey, sortDirection, (employee, key) => {
        if (key === "name") return employee.name;
        if (key === "systemId") return employee.systemId;
        if (key === "matricule") return employee.companyMatricule;
        if (key === "company") return employee.company;
        if (key === "province") return employee.province;
        return "";
      }),
    [filtered, sortKey, sortDirection],
  );

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const pageData = sorted.slice(start, start + pageSize);

  const columnDefs = [
    { key: "photo", label: t.safecheck.employees.columns.photo, sortable: false },
    { key: "name", label: t.safecheck.employees.columns.name, sortable: true },
    { key: "systemId", label: t.safecheck.employees.columns.systemId, sortable: true },
    { key: "matricule", label: t.safecheck.employees.columns.matricule, sortable: true },
    { key: "company", label: t.safecheck.employees.columns.company, sortable: true },
    { key: "province", label: t.safecheck.employees.columns.province, sortable: true },
  ] as const;

  const handleExport = () => {
    exportTable(
      "employes.csv",
      ["Nom", "ID Système", "Entreprise", "Province", "Agence", "Statut"],
      filtered.map((employee) => [
        employee.name,
        employee.systemId,
        employee.company,
        employee.province,
        employee.branch,
        employee.status,
      ]),
    );
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.nav.employees },
        ]}
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-bold text-foreground">{t.safecheck.employees.title}</h1>
        <Link
          to="/dashboard/employees/create"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
        >
          <Plus size={16} />
          {t.safecheck.employees.add}
        </Link>
      </div>

      <div className="theme-card p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <input
            value={topSearch}
            onChange={(event) => {
              setTopSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Rechercher..."
            className={`${inputClass} w-full max-w-[260px]`}
          />
          <button
            type="button"
            onClick={printPage}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
          >
            <Printer size={16} />
            {t.safecheck.print}
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
          >
            <Download size={16} />
            Exporter CSV
          </button>
          <button
            type="button"
            onClick={() => {
              setTopSearch("");
              setCompanyFilter("");
              setProvinceFilter("");
              setBranchFilter("");
              setSystemIdFilter("");
              setStatusFilter("");
              setTableSearch("");
              setPage(1);
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-card-muted"
          >
            <RotateCcw size={16} />
          </button>
        </div>

        <div className="rounded-xl border border-border p-4">
          <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Search size={14} />
            <span>{t.safecheck.filters}</span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <FormField label={t.safecheck.fields.company}>
              <select
                value={companyFilter}
                onChange={(event) => {
                  setCompanyFilter(event.target.value);
                  setPage(1);
                }}
                className={selectClass}
              >
                {companyOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label={t.safecheck.fields.province}>
              <select
                value={provinceFilter}
                onChange={(event) => {
                  setProvinceFilter(event.target.value);
                  setPage(1);
                }}
                className={selectClass}
              >
                {provinceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label={t.safecheck.fields.branch}>
              <select
                value={branchFilter}
                onChange={(event) => {
                  setBranchFilter(event.target.value);
                  setPage(1);
                }}
                className={selectClass}
              >
                {branchOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label={t.safecheck.fields.systemId}>
              <input
                value={systemIdFilter}
                onChange={(event) => {
                  setSystemIdFilter(event.target.value);
                  setPage(1);
                }}
                className={inputClass}
                placeholder="Ex: SFC0001"
              />
            </FormField>
          </div>
          <div className="mt-4 max-w-xs">
            <FormField label={t.safecheck.fields.status}>
              <select
                value={statusFilter}
                onChange={(event) => {
                  setStatusFilter(event.target.value);
                  setPage(1);
                }}
                className={selectClass}
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </FormField>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
            >
              <Search size={15} />
              {t.safecheck.filter}
            </button>
            <button
              type="button"
              onClick={() => {
                setCompanyFilter("");
                setProvinceFilter("");
                setBranchFilter("");
                setSystemIdFilter("");
                setStatusFilter("");
                setPage(1);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm text-muted-foreground hover:bg-card-muted"
            >
              <RotateCcw size={15} />
              {t.safecheck.reset}
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-border py-3">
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
          <table className="w-full min-w-[1100px]">
            <thead>
              <tr className="border-b border-border bg-card-muted/40">
                {columnDefs.map((column) => (
                  <SortableTableHead
                    key={column.key}
                    label={column.label}
                    columnKey={column.key}
                    activeKey={sortKey}
                    direction={sortDirection}
                    onSort={handleSort}
                    sortable={column.sortable}
                  />
                ))}
              </tr>
            </thead>
            <tbody>
              {pageData.map((employee) => (
                <tr key={employee.id} className="border-b border-border last:border-0 hover:bg-card-muted/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <ChevronRight size={14} className="text-muted" />
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-purple-soft text-xs font-semibold text-purple">
                        {employee.name
                          .split(" ")
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((part) => part[0]?.toUpperCase() ?? "")
                          .join("")}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-foreground">{employee.name}</td>
                  <td className="px-4 py-3">
                    <StatusBadge variant="purple">{employee.systemId}</StatusBadge>
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground">{employee.companyMatricule}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{employee.company}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{employee.province}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between pt-4 text-sm text-muted">
          <span>
            Affichage de {sorted.length === 0 ? 0 : start + 1} à {Math.min(start + pageSize, sorted.length)} sur {sorted.length} entrées
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="rounded-lg border border-border px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Précédente
            </button>
            <button
              type="button"
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage >= totalPages}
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
