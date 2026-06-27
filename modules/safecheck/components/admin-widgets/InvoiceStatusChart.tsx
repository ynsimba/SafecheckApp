import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { DashboardCard } from "@/shared/ui/DashboardCard";
import { ChartTooltip } from "@/shared/ui/ChartTooltip";
import { useChartTheme } from "@/shared/hooks/useChartTheme";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { resolveChartData } from "@/shared/lib/resolveChartColor";
import { adminInvoiceStatus } from "../../data";

export function InvoiceStatusChart() {
  const { tick, grid, isDark } = useChartTheme();
  const { t } = useTranslation();

  const data = resolveChartData(
    adminInvoiceStatus.map((item) => ({
      ...item,
      label: t.safecheck.adminDashboard.invoiceStatus[item.key as keyof typeof t.safecheck.adminDashboard.invoiceStatus],
    })),
    isDark,
  );

  return (
    <Link to="/dashboard/invoices">
      <DashboardCard title={t.safecheck.adminDashboard.invoiceOverview} className="transition-all hover:border-accent/40 hover:shadow-[var(--shadow)]">
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 8, left: 4, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={grid} horizontal={false} />
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fill: tick, fontSize: 11 }}
            width={100}
          />
          <Tooltip content={<ChartTooltip />} />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={18}>
            {data.map((entry) => (
              <Cell key={entry.key} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      </DashboardCard>
    </Link>
  );
}
