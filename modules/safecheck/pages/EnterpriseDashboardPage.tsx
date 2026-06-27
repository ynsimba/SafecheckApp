import { Link } from "react-router-dom";
import { useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock3,
  DollarSign,
  FileText,
  Filter,
  Heart,
  Hourglass,
  LayoutDashboard,
  Plus,
  Smile,
  TrendingUp,
  Trophy,
  UserPlus,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { inputClass, selectClass } from "../components/FormField";
import { EnterpriseDashboardQuickAccess } from "../components/enterprise-dashboard/EnterpriseDashboardQuickAccess";
import { EnterpriseDashboardRankingCard } from "../components/enterprise-dashboard/EnterpriseDashboardRankingCard";
import { EnterpriseDashboardCareTypes } from "../components/enterprise-dashboard/EnterpriseDashboardCareTypes";
import { EnterpriseDashboardAgePyramid } from "../components/enterprise-dashboard/EnterpriseDashboardAgePyramid";
import { enterpriseDashboardData } from "../data/enterpriseDashboard";
import { useEnterpriseDashboardAlerts } from "../hooks/useEnterpriseDashboardAlerts";
import { hospitalOptions } from "../data";
import { cn } from "@/shared/lib/cn";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
      {children}
    </p>
  );
}

function SynthesisCard({
  title,
  subtitle,
  icon: Icon,
  children,
}: {
  title: string;
  subtitle?: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="theme-card flex h-full flex-col p-5">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft">
          <Icon size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

function MetricCard({
  title,
  value,
  footer,
  icon: Icon,
  iconClassName,
  href,
}: {
  title: string;
  value: string;
  footer: React.ReactNode;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  iconClassName: string;
  href?: string;
}) {
  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className={cn("flex h-11 w-11 items-center justify-center rounded-full", iconClassName)}>
          <Icon size={20} />
        </div>
        <p className="text-3xl font-bold text-foreground">{value}</p>
      </div>
      <p className="mt-3 text-sm font-medium text-foreground">{title}</p>
      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">{footer}</p>
    </>
  );

  if (href) {
    return (
      <Link
        to={href}
        className="theme-card block p-5 transition-all hover:border-accent/40 hover:shadow-[var(--shadow)]"
      >
        {content}
      </Link>
    );
  }

  return <div className="theme-card p-5">{content}</div>;
}

function BreakdownRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="flex items-center gap-2 text-muted-foreground">
        <Icon size={15} className="text-primary" />
        {label}
      </span>
      <span className="font-semibold text-foreground">{value}</span>
    </div>
  );
}

export function EnterpriseDashboardPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.dashboard.enterpriseBoard;
  const data = enterpriseDashboardData;

  useEnterpriseDashboardAlerts();

  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [hospital, setHospital] = useState("");
  const [activeQuickAccess, setActiveQuickAccess] = useState("admissions");

  const quickAccessItems = data.quickAccess.map((item) => ({
    ...item,
    label: labels.quickAccess[item.id],
  }));

  const careTypeRows = data.careTypes.map((row) => ({
    type: labels.careTypes.rows[row.type],
    quantity: row.quantity,
    price: row.price,
  }));

  const subtitle = labels.subtitle
    .replace("{budget}", data.header.budgetLabel)
    .replace("{year}", data.header.forecastYear)
    .replace("{beneficiaries}", String(data.header.beneficiaries));

  return (
    <div className="space-y-5">
      <div className="theme-card p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft">
              <LayoutDashboard size={22} className="text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{labels.pageTitle}</h1>
              <p className="mt-1 text-sm text-muted">{subtitle}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex max-w-xs rounded-full bg-accent-soft px-4 py-2 text-center text-xs font-semibold leading-snug text-accent-foreground">
              {data.header.companyBadge}
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground">
              <CalendarDays size={16} className="text-primary" />
              {data.header.displayDate}
            </span>
          </div>
        </div>
      </div>

      <div className="theme-card p-5">
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-muted">
              {labels.filters.from}
            </label>
            <input
              type="date"
              value={dateFrom}
              onChange={(event) => setDateFrom(event.target.value)}
              className={`${inputClass} min-w-[160px]`}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-muted">
              {labels.filters.to}
            </label>
            <input
              type="date"
              value={dateTo}
              onChange={(event) => setDateTo(event.target.value)}
              className={`${inputClass} min-w-[160px]`}
            />
          </div>
          <div className="min-w-[220px] flex-1">
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-muted">
              {labels.filters.hospital}
            </label>
            <select
              value={hospital}
              onChange={(event) => setHospital(event.target.value)}
              className={selectClass}
            >
              {hospitalOptions.map((option) => (
                <option key={option.value || "all"} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            <Filter size={15} />
            {labels.filters.apply}
          </button>
          <button
            type="button"
            className="rounded-lg border border-border bg-card px-4 py-2.5 text-xs font-semibold tracking-wide text-muted-foreground transition-colors hover:bg-card-muted"
          >
            {labels.filters.fullHistory}
          </button>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted">{labels.filterDisclaimer}</p>
      </div>

      <div>
        <SectionLabel>{labels.sections.quickAccess}</SectionLabel>
        <EnterpriseDashboardQuickAccess
          items={quickAccessItems}
          activeId={activeQuickAccess}
          onSelect={setActiveQuickAccess}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <EnterpriseDashboardRankingCard
          title={labels.visitDistribution.title}
          icon={Trophy}
          iconClassName="bg-teal-soft text-green"
          viewAllLabel={labels.visitDistribution.viewAll}
          badgeClassName="bg-[#ebe9fe] text-[#6d5dd3]"
          columns={[
            { title: labels.visitDistribution.agents, entries: [...data.visitDistribution.agents] },
            { title: labels.visitDistribution.spouses, entries: [...data.visitDistribution.spouses] },
            { title: labels.visitDistribution.children, entries: [...data.visitDistribution.children] },
          ]}
        />
        <EnterpriseDashboardRankingCard
          title={labels.pathologies.title}
          icon={Plus}
          iconClassName="bg-pink-soft text-pink"
          badgeClassName="bg-teal-soft text-green"
          columns={[
            { title: labels.visitDistribution.agents, entries: [...data.frequentPathologies.agents] },
            { title: labels.visitDistribution.spouses, entries: [...data.frequentPathologies.spouses] },
            { title: labels.visitDistribution.children, entries: [...data.frequentPathologies.children] },
          ]}
        />
        <EnterpriseDashboardCareTypes
          title={labels.careTypes.title}
          columns={labels.careTypes.columns}
          rows={careTypeRows}
        />
        <EnterpriseDashboardAgePyramid
          title={labels.agePyramid.title}
          subtitle={labels.agePyramid.subtitle}
          data={[...data.agePyramid]}
        />
      </div>

      <div>
        <SectionLabel>{labels.sections.synthesis}</SectionLabel>
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-4">
          <SynthesisCard title={labels.budget.title} icon={Wallet}>
            <div className="space-y-4 text-sm">
              <div className="border-b border-border pb-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  {labels.budget.allocated}
                </p>
                <p className="mt-1 text-xs text-muted">{labels.budget.annualForecast}</p>
                <p className="mt-1 text-xs text-muted">
                  {labels.budget.periodRange
                    .replace("{start}", data.budget.periodStart)
                    .replace("{end}", data.budget.periodEnd)}
                </p>
                <p className="mt-2 text-2xl font-bold text-foreground">{data.budget.allocatedAmount}</p>
              </div>
              <div className="border-b border-border pb-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  {labels.budget.cumulative}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {labels.budget.cumulativeOn.replace("{date}", data.budget.cumulativeDate)}
                </p>
                <div className="mt-2 flex items-end justify-between gap-3">
                  <p className="text-xl font-bold text-foreground">{data.budget.cumulativePercent}</p>
                  <p className="text-sm font-semibold text-primary">{data.budget.cumulativeAmount}</p>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  {labels.budget.outOfPackage}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {labels.budget.outOfPackageOn.replace("{date}", data.budget.outOfPackageDate)}
                </p>
                <div className="mt-2 flex items-end justify-between gap-3">
                  <p className="text-xl font-bold text-foreground">{data.budget.outOfPackagePercent}</p>
                  <p className="text-sm font-semibold text-primary">{data.budget.outOfPackageAmount}</p>
                </div>
              </div>
            </div>
          </SynthesisCard>

          <SynthesisCard
            title={labels.averageConsumption.title}
            subtitle={labels.averageConsumption.subtitle}
            icon={Clock3}
          >
            <p className="mb-4 text-3xl font-bold text-foreground">{data.averageConsumption.attendanceRate}</p>
            <p className="mb-4 text-xs font-medium text-muted">{labels.averageConsumption.attendanceRate}</p>
            <div className="space-y-3">
              <BreakdownRow
                icon={DollarSign}
                label={labels.averageConsumption.amountPerAdmission}
                value={data.averageConsumption.amountPerAdmission}
              />
              <BreakdownRow
                icon={DollarSign}
                label={labels.averageConsumption.amountPerAgent}
                value={data.averageConsumption.amountPerAgent}
              />
              <BreakdownRow
                icon={Users}
                label={labels.averageConsumption.admittedAgents}
                value={data.averageConsumption.admittedAgents}
              />
            </div>
          </SynthesisCard>

          <SynthesisCard
            title={labels.workforce.title}
            subtitle={labels.workforce.subtitle}
            icon={Users}
          >
            <p className="mb-1 text-3xl font-bold text-foreground">{data.workforce.total}</p>
            <p className="mb-4 text-xs font-medium text-muted">{labels.workforce.total}</p>
            <div className="space-y-3">
              <BreakdownRow icon={Users} label={labels.workforce.agents} value={data.workforce.agents} />
              <BreakdownRow icon={Heart} label={labels.workforce.spouses} value={data.workforce.spouses} />
              <BreakdownRow icon={Smile} label={labels.workforce.children} value={data.workforce.children} />
            </div>
          </SynthesisCard>

          <SynthesisCard
            title={labels.attendance.title}
            subtitle={labels.attendance.subtitle}
            icon={UserPlus}
          >
            <p className="mb-1 text-3xl font-bold text-foreground">{data.attendance.total}</p>
            <p className="mb-4 text-xs font-medium text-muted">{labels.attendance.total}</p>
            <div className="space-y-3">
              <BreakdownRow icon={Users} label={labels.attendance.agents} value={data.attendance.agents} />
              <BreakdownRow icon={Heart} label={labels.attendance.spouses} value={data.attendance.spouses} />
              <BreakdownRow icon={Smile} label={labels.attendance.children} value={data.attendance.children} />
            </div>
          </SynthesisCard>
        </div>
      </div>

      <div>
        <SectionLabel>{labels.sections.invoicesAdmissions}</SectionLabel>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <MetricCard
            title={labels.metrics.admissions}
            value={data.metrics.admissions.value}
            footer={
              <span className="inline-flex items-center gap-1">
                <TrendingUp size={13} className="text-teal" />
                {labels.metrics.dailyAttendance}
              </span>
            }
            icon={CalendarDays}
            iconClassName="bg-teal-soft text-teal"
            to="/dashboard/admissions"
          />
          <MetricCard
            title={labels.metrics.allInvoices}
            value={data.metrics.allInvoices.value}
            footer={
              <span className="inline-flex items-center gap-1">
                <DollarSign size={13} className="text-primary" />
                {data.metrics.allInvoices.amount}
              </span>
            }
            icon={FileText}
            iconClassName="bg-primary-soft text-primary"
            to="/dashboard/invoices"
          />
          <MetricCard
            title={labels.metrics.outOfPackageInvoices}
            value={data.metrics.outOfPackageInvoices.value}
            footer={
              <span className="inline-flex items-center gap-1">
                <FileText size={13} className="text-pink" />
                {data.metrics.outOfPackageInvoices.amount}
              </span>
            }
            icon={AlertCircle}
            iconClassName="bg-yellow-soft text-yellow"
          />
          <MetricCard
            title={labels.metrics.inProgress}
            value={data.metrics.inProgress.value}
            footer={
              <span className="inline-flex items-center gap-1">
                <Hourglass size={13} className="text-muted" />
                {data.metrics.inProgress.amount}
              </span>
            }
            icon={Clock3}
            iconClassName="bg-yellow-soft text-yellow"
          />
          <MetricCard
            title={labels.metrics.validated}
            value={data.metrics.validated.value}
            footer={
              <span className="inline-flex items-center gap-1">
                <TrendingUp size={13} className="text-green" />
                {data.metrics.validated.amount}
              </span>
            }
            icon={CheckCircle2}
            iconClassName="bg-teal-soft text-green"
            to="/dashboard/invoices/approved"
          />
          <MetricCard
            title={labels.metrics.savings}
            value={data.metrics.savings.value}
            footer={
              <span className="inline-flex items-center gap-1">
                <DollarSign size={13} className="text-purple" />
                {data.metrics.savings.footer}
              </span>
            }
            icon={Zap}
            iconClassName="bg-purple-soft text-purple"
          />
        </div>
      </div>
    </div>
  );
}
