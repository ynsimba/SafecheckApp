"use client";

import Link from "next/link";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { DashboardCard } from "@/shared/ui/DashboardCard";
import { ChartTooltip } from "@/shared/ui/ChartTooltip";
import { useChartTheme } from "@/shared/hooks/useChartTheme";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { brand } from "@/shared/lib/safecheckBrand";
import { adminAdmissionsTrend } from "../../data";

export function AdmissionsTrendChart() {
  const { tick, grid } = useChartTheme();
  const { t } = useTranslation();

  return (
    <Link href="/dashboard/admissions" className="block lg:col-span-2">
      <DashboardCard title={t.safecheck.adminDashboard.admissionsTrend} className="transition-all hover:border-accent/40 hover:shadow-[var(--shadow)]">
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={adminAdmissionsTrend} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="adminAdmissionsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={brand.navy} stopOpacity={0.25} />
              <stop offset="100%" stopColor={brand.navy} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: tick, fontSize: 12 }}
            tickFormatter={(v) => t.common.months[v] ?? v}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: tick, fontSize: 11 }}
            width={40}
          />
          <Tooltip content={<ChartTooltip />} />
          <Area
            type="monotone"
            dataKey="value"
            name={t.safecheck.adminDashboard.admissionsLabel}
            stroke={brand.navy}
            strokeWidth={2.5}
            fill="url(#adminAdmissionsGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
      </DashboardCard>
    </Link>
  );
}
