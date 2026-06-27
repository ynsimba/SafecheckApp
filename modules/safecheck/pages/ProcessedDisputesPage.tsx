import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { Plus, RotateCcw } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { selectClass } from "../components/FormField";
import {
  hospitalDisputes,
  PROCESSED_DISPUTE_DEFAULT_STATUS,
  processedDisputeStatusFilterOptions,
} from "../data";

type ProcessedDisputeStatus = Extract<DisputeStatus, "closed" | "resolved" | "rejected">;

export function ProcessedDisputesPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.disputes.list;

  const [draftStatus, setDraftStatus] = useState<ProcessedDisputeStatus>(
    PROCESSED_DISPUTE_DEFAULT_STATUS,
  );
  const [appliedStatus, setAppliedStatus] = useState<ProcessedDisputeStatus>(
    PROCESSED_DISPUTE_DEFAULT_STATUS,
  );

  const applyFilters = () => {
    setAppliedStatus(draftStatus);
  };

  const resetFilters = () => {
    setDraftStatus(PROCESSED_DISPUTE_DEFAULT_STATUS);
    setAppliedStatus(PROCESSED_DISPUTE_DEFAULT_STATUS);
  };

  const filtered = useMemo(() => {
    return hospitalDisputes.filter((dispute) => dispute.status === appliedStatus);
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
            onChange={(event) =>
              setDraftStatus(event.target.value as ProcessedDisputeStatus)
            }
            className={`${selectClass} w-full min-w-[200px] max-w-xs`}
          >
            {processedDisputeStatusFilterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {labels.statuses[option.value]}
              </option>
            ))}
          </select>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={applyFilters}
              className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-card-muted"
            >
              {t.safecheck.filter}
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

        <div className="flex min-h-[280px] items-center justify-center px-5 py-16">
          {filtered.length === 0 && (
            <p className="text-sm text-muted">{labels.empty}</p>
          )}
        </div>
      </div>
    </>
  );
}
