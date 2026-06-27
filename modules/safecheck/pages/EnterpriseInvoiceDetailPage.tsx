import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ClipboardList,
  Clock3,
  Download,
  FileText,
  Printer,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { usePageActions } from "@/shared/hooks/usePageActions";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { getEnterpriseInvoiceDetail } from "../data";
import { cn } from "@/shared/lib/cn";

type EnterpriseInvoiceDetailPageProps = {
  displayId: number;
};

function formatUsd(amount: number): string {
  return `${amount.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} USD`;
}

export function EnterpriseInvoiceDetailPage({ displayId }: EnterpriseInvoiceDetailPageProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const labels = t.safecheck.invoices.enterpriseDetail;
  const listLabels = t.safecheck.invoices.enterpriseAll;
  const { printPage } = usePageActions();

  const invoice = getEnterpriseInvoiceDetail(displayId);

  if (!invoice) {
    return (
      <div className="theme-card p-8 text-center">
        <p className="text-sm text-muted">{labels.notFound}</p>
        <Link
          to="/dashboard/invoices"
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary"
        >
          <ArrowLeft size={14} />
          {labels.back}
        </Link>
      </div>
    );
  }

  const statusLabel = listLabels.statuses[invoice.status];
  const treatmentLabel = labels.treatmentTypes[invoice.treatmentType];
  const natureLabel = labels.invoiceNatures[invoice.invoiceNature];

  return (
    <>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
        <Breadcrumbs
          homeHref="/dashboard/enterprise"
          items={[
            { label: t.safecheck.nav.invoices, href: "/dashboard/invoices" },
            { label: labels.pageTitle.replace("{id}", String(invoice.displayId)) },
          ]}
        />
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-pink/30 px-3 py-2 text-sm font-medium text-pink opacity-60"
          >
            <Download size={15} />
            {labels.download}
          </button>
          <button
            type="button"
            onClick={printPage}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
          >
            <Printer size={15} />
            {labels.print}
          </button>
          <button
            type="button"
            onClick={() => navigate("/dashboard/invoices")}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
          >
            <ArrowLeft size={15} />
            {labels.back}
          </button>
        </div>
      </div>

      <div className="mb-5">
        <h1 className="text-2xl font-semibold text-foreground">
          {labels.pageTitle.replace("{id}", String(invoice.displayId))}
        </h1>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="inline-flex rounded-md bg-primary-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
            {statusLabel}
          </span>
          <span className="inline-flex rounded-md bg-card-muted px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            {treatmentLabel}
          </span>
          <span className="inline-flex rounded-md bg-teal-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-teal">
            {natureLabel}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-5">
          <section className="theme-card p-5">
            <div className="mb-4 flex items-center gap-2">
              <FileText size={18} className="text-primary" />
              <h2 className="text-base font-semibold text-foreground">{labels.sections.info}</h2>
            </div>
            <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                  {labels.fields.patientEmployee}
                </dt>
                <dd className="mt-1 text-sm text-foreground">{invoice.patientEmployee ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                  {labels.fields.company}
                </dt>
                <dd className="mt-1 text-sm text-foreground">{invoice.company}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                  {labels.fields.hospital}
                </dt>
                <dd className="mt-1 text-sm text-foreground">{invoice.hospital}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                  {labels.fields.treatmentType}
                </dt>
                <dd className="mt-1">
                  <span className="inline-flex rounded-md bg-card-muted px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {treatmentLabel}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                  {labels.fields.invoiceNature}
                </dt>
                <dd className="mt-1">
                  <span className="inline-flex rounded-md bg-teal-soft px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-teal">
                    {natureLabel}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                  {labels.fields.providerReference}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-pink">{invoice.providerReference}</dd>
              </div>
              <div className="md:col-span-2">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                  {labels.fields.period}
                </dt>
                <dd className="mt-1 text-sm text-foreground">
                  {invoice.periodStart} → {invoice.periodEnd}
                </dd>
              </div>
              <div className="md:col-span-2">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                  {labels.fields.submissionNotes}
                </dt>
                <dd className="mt-1 rounded-lg bg-card-muted/40 p-3 text-sm leading-relaxed text-foreground">
                  {invoice.submissionNotes}
                </dd>
              </div>
            </dl>
          </section>

          <section className="theme-card overflow-hidden">
            <div className="flex items-center gap-2 border-b border-border px-5 py-4">
              <ClipboardList size={18} className="text-primary" />
              <h2 className="text-base font-semibold text-foreground">{labels.sections.acts}</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="border-b border-border bg-card-muted/50">
                    {labels.actColumns.map((column) => (
                      <th
                        key={column}
                        className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {invoice.medicalActs.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-sm text-muted">
                        {labels.emptyActs}
                      </td>
                    </tr>
                  ) : (
                    invoice.medicalActs.map((act) => (
                      <tr key={act.id} className="border-b border-border last:border-0">
                        <td className="px-4 py-3 text-sm text-foreground">{act.code}</td>
                        <td className="px-4 py-3 text-sm text-foreground">{act.label}</td>
                        <td className="px-4 py-3 text-sm text-foreground">
                          {formatUsd(act.cost)}
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground">{act.date}</td>
                      </tr>
                    ))
                  )}
                </tbody>
                <tfoot>
                  <tr className="bg-primary-soft/50">
                    <td
                      colSpan={3}
                      className="px-4 py-3 text-sm font-semibold uppercase tracking-wide text-primary"
                    >
                      {labels.totalBilled}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold text-primary">
                      {formatUsd(invoice.totalAmount)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>

          <section className="theme-card p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-primary" />
                <h2 className="text-base font-semibold text-foreground">{labels.sections.document}</h2>
              </div>
              <button
                type="button"
                disabled
                className={cn(
                  "inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-pink/30 px-3 py-2 text-sm font-medium text-pink opacity-60",
                )}
              >
                <Download size={15} />
                {labels.download}
              </button>
            </div>
            <div className="flex min-h-[180px] items-center justify-center rounded-xl border border-dashed border-border bg-card-muted/30 p-6 text-center">
              <div>
                <FileText size={36} className="mx-auto text-muted" />
                <p className="mt-3 text-sm font-medium text-foreground">{invoice.fileName}</p>
                <p className="mt-1 text-xs text-muted">{labels.documentHint}</p>
              </div>
            </div>
          </section>
        </div>

        <aside className="theme-card h-fit p-5">
          <div className="mb-4 flex items-center gap-2">
            <Clock3 size={18} className="text-primary" />
            <h2 className="text-base font-semibold text-foreground">{labels.sections.tracking}</h2>
          </div>
          <dl className="space-y-4">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                {labels.fields.number}
              </dt>
              <dd className="mt-1 text-lg font-semibold text-pink">#{invoice.displayId}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                {labels.fields.submittedAt}
              </dt>
              <dd className="mt-1 text-sm text-foreground">{invoice.submittedAt}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                {labels.fields.totalAmount}
              </dt>
              <dd className="mt-1 text-lg font-bold text-primary">{formatUsd(invoice.totalAmount)}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                {labels.fields.coveredAmount}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {formatUsd(invoice.coveredAmount)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                {labels.fields.currentStatus}
              </dt>
              <dd className="mt-1">
                <span className="inline-flex rounded-md bg-primary-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
                  {statusLabel}
                </span>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </>
  );
}
