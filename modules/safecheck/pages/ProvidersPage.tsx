"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  Download,
  Eye,
  Pencil,
  Plus,
  Printer,
  RotateCcw,
  X,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { usePageActions } from "@/shared/hooks/usePageActions";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { StatusBadge } from "../components/StatusBadge";
import { inputClass, selectClass } from "../components/FormField";
import { providers, providerProvinceOptions, providerTypeOptions } from "../data";
import { listActionRoutes } from "../navigation/dashboardRoutes";

export function ProvidersPage() {
  const { t } = useTranslation();
  const { exportTable, printPage, notifyDeleted, navigate } = usePageActions();
  const [globalSearch, setGlobalSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("active");
  const [cityFilter, setCityFilter] = useState("");
  const [provinceFilter, setProvinceFilter] = useState("");
  const [tableSearch, setTableSearch] = useState("");
  const [pageSize, setPageSize] = useState(25);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return providers.filter((provider) => {
      const byGlobalSearch = globalSearch
        ? provider.commercialName.toLowerCase().includes(globalSearch.toLowerCase())
        : true;
      const byType = typeFilter ? provider.type === typeFilter : true;
      const byStatus = statusFilter ? provider.status === statusFilter : true;
      const byCity = cityFilter
        ? provider.city.toLowerCase().includes(cityFilter.toLowerCase())
        : true;
      const byProvince = provinceFilter ? provider.province === provinceFilter : true;
      const byTable = tableSearch
        ? `${provider.id} ${provider.commercialName} ${provider.city} ${provider.phone} ${provider.email}`
            .toLowerCase()
            .includes(tableSearch.toLowerCase())
        : true;

      return byGlobalSearch && byType && byStatus && byCity && byProvince && byTable;
    });
  }, [globalSearch, typeFilter, statusFilter, cityFilter, provinceFilter, tableSearch]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const pageData = filtered.slice(start, start + pageSize);

  const handleExport = () => {
    exportTable(
      "prestataires.csv",
      ["ID", "Nom Commercial", "Type", "Ville", "Téléphone", "Email", "Statut"],
      filtered.map((provider) => [
        provider.id,
        provider.commercialName,
        provider.type,
        provider.city,
        provider.phone,
        provider.email,
        provider.status === "active" ? "ACTIF" : "INACTIF",
      ]),
    );
  };

  const getTypeVariant = (type: (typeof providers)[number]["type"]) => {
    if (type === "PHARMACIE") return "success";
    if (type === "CABINET MÉDICAL") return "warning";
    if (type === "CLINIQUE") return "info";
    return "purple";
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.nav.management },
          { label: t.safecheck.providers.title },
        ]}
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-bold text-foreground">{t.safecheck.providers.listTitle}</h1>
        <Link
          href="/dashboard/providers/create"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
        >
          <Plus size={16} />
          {t.safecheck.providers.add}
        </Link>
      </div>

      <div className="theme-card p-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
          <input
            value={globalSearch}
            onChange={(event) => {
              setGlobalSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Rechercher..."
            className={inputClass}
          />
          <select
            value={typeFilter}
            onChange={(event) => {
              setTypeFilter(event.target.value);
              setPage(1);
            }}
            className={selectClass}
          >
            {providerTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value);
              setPage(1);
            }}
            className={selectClass}
          >
            <option value="active">Actifs</option>
            <option value="inactive">Inactifs</option>
          </select>
          <input
            value={cityFilter}
            onChange={(event) => {
              setCityFilter(event.target.value);
              setPage(1);
            }}
            placeholder="Filtrer par ville..."
            className={inputClass}
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
            >
              <Download size={14} />
              Exporter CSV
            </button>
            <button
              type="button"
              onClick={printPage}
              className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
            >
              <Printer size={14} />
              Imprimer
            </button>
            <button
              type="button"
              onClick={() => {
                setGlobalSearch("");
                setTypeFilter("");
                setStatusFilter("active");
                setCityFilter("");
                setProvinceFilter("");
                setTableSearch("");
                setPage(1);
              }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-card-muted"
            >
              <RotateCcw size={14} />
            </button>
          </div>
          <select
            value={provinceFilter}
            onChange={(event) => {
              setProvinceFilter(event.target.value);
              setPage(1);
            }}
            className={`${selectClass} md:col-span-1`}
          >
            {providerProvinceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="theme-card mt-5">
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
                {["ID", "Nom Commercial", "Type", "Ville", "Contact", "Statut", "Actions"].map((title) => (
                  <th
                    key={title}
                    className="px-4 py-3 text-left text-[11px] font-semibold tracking-wide text-muted"
                  >
                    <span className="inline-flex items-center gap-1 uppercase">
                      {title}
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
              {pageData.map((provider) => (
                <tr key={provider.id} className="border-b border-border last:border-0 hover:bg-card-muted/30">
                  <td className="px-4 py-3 text-sm text-foreground">{provider.id}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-foreground">{provider.commercialName}</td>
                  <td className="px-4 py-3">
                    <StatusBadge variant={getTypeVariant(provider.type)}>
                      {provider.type}
                    </StatusBadge>
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground">{provider.city}</td>
                  <td className="px-4 py-3 text-xs text-foreground">
                    <p>{provider.phone}</p>
                    <p className="text-muted">{provider.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge variant={provider.status === "active" ? "success" : "neutral"}>
                      {provider.status === "active" ? "ACTIF" : "INACTIF"}
                    </StatusBadge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => navigate(listActionRoutes.providerView)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded border border-teal/50 text-teal hover:bg-teal-soft"
                      >
                        <Eye size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(listActionRoutes.providerEdit)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded border border-primary/50 text-primary hover:bg-primary-soft"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={notifyDeleted}
                        className="inline-flex h-7 w-7 items-center justify-center rounded border border-yellow/50 text-yellow hover:bg-yellow-soft"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-border px-5 py-4 text-sm text-muted">
          <span>
            Affichage de {filtered.length === 0 ? 0 : start + 1} à {Math.min(start + pageSize, filtered.length)} sur {filtered.length} entrées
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
