"use client";

import Link from "next/link";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { DashboardCard } from "@/shared/ui/DashboardCard";
import { ChartTooltip } from "@/shared/ui/ChartTooltip";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { adminRequestSummary } from "../../data";

export function RequestsSummaryChart() {
  const { t } = useTranslation();

  const data = adminRequestSummary.map((item) => ({
    ...item,
    name: t.safecheck.adminDashboard.requestStatus[item.key as keyof typeof t.safecheck.adminDashboard.requestStatus],
  }));

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Link href="/dashboard/requests">
      <DashboardCard title={t.safecheck.adminDashboard.requestsOverview} className="transition-all hover:border-accent/40 hover:shadow-[var(--shadow)]">
      <div className="flex flex-col items-center gap-2">
        <p className="text-3xl font-bold text-foreground">{total}</p>
        <p className="text-xs text-muted">{t.safecheck.adminDashboard.totalRequests}</p>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={75}
            dataKey="value"
            stroke="none"
            paddingAngle={3}
          >
            {data.map((entry) => (
              <Cell key={entry.key} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<ChartTooltip />} />
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span className="text-xs text-muted-foreground">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
      </DashboardCard>
    </Link>
  );
}
