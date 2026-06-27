import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { selectClass } from "../components/FormField";
import { hospitalDisputes, disputeStatusFilterOptions } from "../data";

export function AllDisputesPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.disputes.list;

  const [draftStatus, setDraftStatus] = useState("");
  const [appliedStatus, setAppliedStatus] = useState("");

  const applyFilters = () => {
    setAppliedStatus(draftStatus);
  };

  const filtered = useMemo(() => {
    return hospitalDisputes.filter((dispute) =>
      appliedStatus ? dispute.status === appliedStatus : true,
    );
  }, [appliedStatus]);

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <Breadcrumbs homeHref="/dashboard/hospital" items={[{ label: labels.pageTitle }]} />
        <Link
          to="/dashboard/disputes/create"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
        >
          <Plus size={16} />
          {labels.createButton}
        </Link>
      </div>

      <div className="theme-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
          <select
            value={draftStatus}
            onChange={(event) => setDraftStatus(event.target.value)}
            className={`${selectClass} w-full min-w-[200px] max-w-xs`}
          >
            {disputeStatusFilterOptions.map((option) => (
              <option key={option.value || "all"} value={option.value}>
                {option.value
                  ? labels.statuses[option.value as keyof typeof labels.statuses]
                  : labels.allStatuses}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={applyFilters}
            className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-card-muted"
          >
            {t.safecheck.filter}
          </button>
        </div>

        <div className="flex min-h-[280px] items-center justify-center px-5 py-16">
          {filtered.length === 0 && (
            <p className="text-sm text-muted">{labels.empty}</p>
          )}
        </div>
      </div>
    </>
  );
}
