"use client";

import { useMemo } from "react";
import {
  Check,
  CheckCheck,
  List,
  Search,
  X,
} from "lucide-react";
import { inputClass } from "./FormField";
import { getHospitalActsForPackage } from "../data";
import type { SafecheckTranslations } from "@/shared/i18n/safecheck/types";

type PackageIncludedActsStepProps = {
  hospital: string;
  labels: SafecheckTranslations["packages"]["create"]["includedActs"];
  search: string;
  onSearchChange: (value: string) => void;
  includedActIds: string[];
  onIncludedActIdsChange: (ids: string[]) => void;
};

export function PackageIncludedActsStep({
  hospital,
  labels,
  search,
  onSearchChange,
  includedActIds,
  onIncludedActIdsChange,
}: PackageIncludedActsStepProps) {
  const hospitalActs = useMemo(() => getHospitalActsForPackage(hospital), [hospital]);

  const filteredActs = useMemo(() => {
    if (!search) return hospitalActs;
    const query = search.toLowerCase();
    return hospitalActs.filter(
      (act) =>
        act.code.toLowerCase().includes(query) || act.label.toLowerCase().includes(query),
    );
  }, [hospitalActs, search]);

  const includedSet = useMemo(() => new Set(includedActIds), [includedActIds]);
  const includedCount = hospitalActs.filter((act) => includedSet.has(act.id)).length;
  const outOfPackageCount = hospitalActs.length - includedCount;

  const toggleAct = (actId: string) => {
    if (includedSet.has(actId)) {
      onIncludedActIdsChange(includedActIds.filter((id) => id !== actId));
      return;
    }
    onIncludedActIdsChange([...includedActIds, actId]);
  };

  const selectAll = () => {
    onIncludedActIdsChange(filteredActs.map((act) => act.id));
  };

  const deselectAll = () => {
    const filteredIds = new Set(filteredActs.map((act) => act.id));
    onIncludedActIdsChange(includedActIds.filter((id) => !filteredIds.has(id)));
  };

  const selectedCountLabel = labels.selectedCount
    .replace("{selected}", String(includedCount))
    .replace("{total}", String(hospitalActs.length));

  return (
    <div>
      <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-foreground">
        <List size={16} className="text-primary" />
        {labels.title}
      </div>

      <div className="mb-5 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary-soft px-4 py-3 text-sm text-foreground">
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
          <span className="text-xs font-bold">i</span>
        </span>
        <p>{labels.instructions}</p>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center justify-between rounded-xl border border-border bg-purple-soft/50 px-4 py-3">
          <div>
            <p className="text-xs text-muted">{labels.available}</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{hospitalActs.length}</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-soft">
            <List size={18} className="text-purple" />
          </div>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-border bg-teal-soft/50 px-4 py-3">
          <div>
            <p className="text-xs text-muted">{labels.included}</p>
            <p className="mt-1 text-2xl font-bold text-green">{includedCount}</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-soft">
            <Check size={18} className="text-green" />
          </div>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-border bg-yellow-soft/50 px-4 py-3">
          <div>
            <p className="text-xs text-muted">{labels.outOfPackage}</p>
            <p className="mt-1 text-2xl font-bold text-yellow">{outOfPackageCount}</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-soft">
            <X size={18} className="text-yellow" />
          </div>
        </div>
      </div>

      <div className="relative mb-4">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={labels.searchPlaceholder}
          className={`${inputClass} pl-9`}
        />
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={selectAll}
            disabled={filteredActs.length === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground transition-colors hover:bg-card-muted disabled:cursor-not-allowed disabled:opacity-40"
          >
            <CheckCheck size={15} />
            {labels.selectAll}
          </button>
          <button
            type="button"
            onClick={deselectAll}
            disabled={filteredActs.length === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground transition-colors hover:bg-card-muted disabled:cursor-not-allowed disabled:opacity-40"
          >
            <X size={15} />
            {labels.deselectAll}
          </button>
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
          {selectedCountLabel}
        </p>
      </div>

      {filteredActs.length === 0 ? (
        <div className="rounded-xl border border-border bg-card-muted/20 px-4 py-16 text-center text-sm text-muted">
          {labels.emptyHospital}
        </div>
      ) : (
        <div className="max-h-[420px] overflow-y-auto rounded-xl border border-border">
          {filteredActs.map((act) => {
            const isIncluded = includedSet.has(act.id);
            return (
              <label
                key={act.id}
                className="flex cursor-pointer items-start gap-3 border-b border-border px-4 py-3 last:border-0 hover:bg-card-muted/30"
              >
                <input
                  type="checkbox"
                  checked={isIncluded}
                  onChange={() => toggleAct(act.id)}
                  className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary/30"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-primary">{act.code}</p>
                  <p className="mt-0.5 text-sm text-foreground">{act.label}</p>
                </div>
                <span className="shrink-0 text-sm text-muted">{act.costUsd} USD</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}
