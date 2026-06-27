import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Download,
  FileText,
  Info,
  Plus,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { usePageActions } from "@/shared/hooks/usePageActions";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FilterCard } from "../components/FilterCard";
import { FormField, inputClass, selectClass } from "../components/FormField";
import { StatusBadge } from "../components/StatusBadge";
import {
  authorizationRequestSummary,
  authorizationRequestStatusOptions,
  authorizationRequestUrgencyOptions,
  authorizationRequests,
} from "../data";
import { getStoredAccountType } from "../auth";
import { cn } from "@/shared/lib/cn";
import { authorizationSummaryRoutes } from "../navigation/dashboardRoutes";

type SortKey = keyof Pick<
  AuthorizationRequest,
  "id" | "patient" | "packageCode" | "hospital" | "company" | "urgency" | "date"
>;

function getDashboardHomeHref() {
  const accountType = getStoredAccountType();
  if (accountType === "auditor") return "/dashboard/auditor";
  if (accountType === "hospital") return "/dashboard/hospital";
  if (accountType === "enterprise") return "/dashboard/enterprise";
  return "/dashboard/admin";
}

export function AuthorizationRequestsPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.requests;
  const { exportTable, showToast } = usePageActions();
  const accountType = getStoredAccountType();
  const isAuditor = accountType === "auditor";
  const pageTitle = isAuditor ? t.safecheck.nav.requestsToValidate : labels.title;

  const [toolbarSearch, setToolbarSearch] = useState("");
  const [tableSearch, setTableSearch] = useState("");
  const [pageSize, setPageSize] = useState(25);
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState<SortKey>("id");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const [draftStatus, setDraftStatus] = useState("");
  const [draftUrgency, setDraftUrgency] = useState("");
  const [appliedStatus, setAppliedStatus] = useState("");
  const [appliedUrgency, setAppliedUrgency] = useState("");

  const applyFilters = () => {
    setAppliedStatus(draftStatus);
    setAppliedUrgency(draftUrgency);
    setPage(1);
  };

  const resetFilters = () => {
    setToolbarSearch("");
    setTableSearch("");
    setDraftStatus("");
    setDraftUrgency("");
    setAppliedStatus("");
    setAppliedUrgency("");
    setPage(1);
  };

  const filtered = useMemo(() => {
    return authorizationRequests.filter((request) => {
      const haystack =
        `${request.id} ${request.patient} ${request.patientId} ${request.packageCode} ${request.packageRef} ${request.hospital} ${request.company} ${request.date}`.toLowerCase();

      const byToolbarSearch = toolbarSearch ? haystack.includes(toolbarSearch.toLowerCase()) : true;
      const byTableSearch = tableSearch ? haystack.includes(tableSearch.toLowerCase()) : true;
      const byStatus = appliedStatus ? request.status === appliedStatus : true;
      const byUrgency = appliedUrgency ? request.urgency === appliedUrgency : true;

      return byToolbarSearch && byTableSearch && byStatus && byUrgency;
    });
  }, [toolbarSearch, tableSearch, appliedStatus, appliedUrgency]);

  const sorted = useMemo(() => {
    const copy = [...filtered];
    copy.sort((a, b) => {
      const left = a[sortKey];
      const right = b[sortKey];
      const cmp = String(left).localeCompare(String(right), undefined, { numeric: true });
      return sortDir === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = sorted.length === 0 ? 0 : (currentPage - 1) * pageSize;
  const pageData = sorted.slice(start, start + pageSize);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(key);
    setSortDir("asc");
  };

  const handleExportCsv = () => {
    exportTable(
      "demandes-autorisation.csv",
      Object.values(labels.columns),
      sorted.map((request) => [
        request.id,
        request.patient,
        request.packageCode,
        request.hospital,
        request.company,
        labels.urgency[request.urgency],
        request.date,
      ]),
    );
  };

  const summaryCards = [
    {
      id: "total",
      label: labels.summary.total,
      value: authorizationRequestSummary.total,
      sub: labels.summary.totalSub,
      icon: FileText,
      bg: "bg-purple-soft",
      iconColor: "text-purple",
    },
    {
      id: "pending",
      label: labels.summary.pending,
      value: authorizationRequestSummary.pending,
      sub: labels.summary.pendingSub,
      icon: Clock,
      bg: "bg-yellow-soft",
      iconColor: "text-yellow",
    },
    {
      id: "approved",
      label: labels.summary.approved,
      value: authorizationRequestSummary.approved,
      sub: labels.summary.approvedSub,
      icon: CheckCircle,
      bg: "bg-teal-soft",
      iconColor: "text-green",
    },
    {
      id: "rejected",
      label: labels.summary.rejected,
      value: authorizationRequestSummary.rejected,
      sub: labels.summary.rejectedSub,
      icon: XCircle,
      bg: "bg-danger-soft",
      iconColor: "text-danger",
    },
  ];

  const columns: { key: SortKey; label: string }[] = [
    { key: "id", label: labels.columns.id },
    { key: "patient", label: labels.columns.patient },
    { key: "packageCode", label: labels.columns.package },
    { key: "hospital", label: labels.columns.hospital },
    { key: "company", label: labels.columns.company },
    { key: "urgency", label: labels.columns.urgency },
    { key: "date", label: labels.columns.date },
  ];

  return (
    <>
      <Breadcrumbs
        homeHref={getDashboardHomeHref()}
        items={
          isAuditor
            ? [{ label: t.safecheck.nav.proforma }, { label: pageTitle }]
            : [{ label: pageTitle }]
        }
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-bold text-foreground">{pageTitle}</h1>
        {!isAuditor && (
          <button
            type="button"
            onClick={() => showToast(t.actions.saved)}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            <Plus size={16} />
            {labels.add}
          </button>
        )}
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <Link
            key={card.label}
            to={authorizationSummaryRoutes[card.id as keyof typeof authorizationSummaryRoutes]}
            className={cn(
              "theme-card p-5 transition-all hover:border-accent/40 hover:shadow-[var(--shadow)]",
              card.bg,
            )}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{card.label}</p>
                <p className="mt-1 text-3xl font-bold text-foreground">{card.value}</p>
                <p className="mt-1 text-xs text-muted">{card.sub}</p>
              </div>
              <card.icon size={24} className={card.iconColor} />
            </div>
          </Link>
        ))}
      </div>

      <FilterCard title={labels.filtersTitle} onFilter={applyFilters} onReset={resetFilters}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField label={labels.fields.status}>
            <select
              value={draftStatus}
              onChange={(event) => setDraftStatus(event.target.value)}
              className={selectClass}
            >
              {authorizationRequestStatusOptions.map((option) => (
                <option key={option.value || "all"} value={option.value}>
                  {option.value ? option.label : labels.fields.allStatuses}
                </option>
              ))}
            </select>
          </FormField>
          <FormField label={labels.fields.urgency}>
            <select
              value={draftUrgency}
              onChange={(event) => setDraftUrgency(event.target.value)}
              className={selectClass}
            >
              {authorizationRequestUrgencyOptions.map((option) => (
                <option key={option.value || "all"} value={option.value}>
                  {option.value ? option.label : labels.fields.allUrgencies}
                </option>
              ))}
            </select>
          </FormField>
        </div>
      </FilterCard>

      <div className="theme-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <input
              value={toolbarSearch}
              onChange={(event) => {
                setToolbarSearch(event.target.value);
                setPage(1);
              }}
              placeholder={labels.searchPlaceholder}
              className={`${inputClass} w-full min-w-[180px] max-w-xs`}
            />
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
              <span>{labels.pagination.entries}</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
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
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted">{t.safecheck.searchLabel}</span>
              <input
                value={tableSearch}
                onChange={(event) => {
                  setTableSearch(event.target.value);
                  setPage(1);
                }}
                className="h-9 rounded-md border border-border bg-card px-3 text-sm outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="safecheck-table w-full min-w-[1100px]">
            <thead>
              <tr className="border-b border-border bg-card-muted/50">
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="px-4 py-3 text-left text-[11px] font-semibold tracking-wide text-muted"
                  >
                    <button
                      type="button"
                      onClick={() => toggleSort(column.key)}
                      className="inline-flex items-center gap-1 uppercase"
                    >
                      {column.label}
                      <span className="flex flex-col">
                        <ChevronUp
                          size={10}
                          className={cn(
                            "-mb-1",
                            sortKey === column.key && sortDir === "asc" ? "text-primary" : "",
                          )}
                        />
                        <ChevronDown
                          size={10}
                          className={sortKey === column.key && sortDir === "desc" ? "text-primary" : ""}
                        />
                      </span>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageData.map((request, index) => (
                <tr
                  key={request.id}
                  className={cn(
                    "border-b border-border last:border-0 hover:bg-card-muted/30",
                    index % 2 === 1 ? "bg-card-muted/20" : "bg-card",
                  )}
                >
                  <td className="px-4 py-3 text-sm font-medium text-foreground">
                    <span className="inline-flex items-center gap-2">
                      <ChevronRight size={14} className="text-muted" />
                      #{request.id}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-semibold text-foreground">{request.patient}</p>
                    <p className="text-xs text-muted">{request.patientId}</p>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge variant="purple" className="max-w-xs whitespace-normal text-left leading-snug">
                      {request.packageCode} / {request.packageRef}
                    </StatusBadge>
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground">{request.hospital}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{request.company}</td>
                  <td className="px-4 py-3">
                    <StatusBadge variant="info" className="gap-1">
                      <Info size={12} />
                      {labels.urgency[request.urgency]}
                    </StatusBadge>
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground">{request.date}</td>
                </tr>
              ))}
              {pageData.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-16 text-center text-sm text-muted">
                    {labels.empty}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-4 text-sm text-muted">
          <span>
            {labels.pagination.showing} {sorted.length === 0 ? 0 : start + 1} {labels.pagination.to}{" "}
            {Math.min(start + pageSize, sorted.length)} {labels.pagination.of} {sorted.length}{" "}
            {labels.pagination.entries}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              className="rounded-lg border border-border px-3 py-1.5 transition-colors hover:bg-card-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              {labels.pagination.previous}
            </button>
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
              className="rounded-lg border border-border px-3 py-1.5 transition-colors hover:bg-card-muted disabled:cursor-not-allowed disabled:opacity-50"
            >
              {labels.pagination.next}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
