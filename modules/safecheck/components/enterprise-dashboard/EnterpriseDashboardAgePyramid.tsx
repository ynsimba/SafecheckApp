import { Expand } from "lucide-react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { useChartTheme } from "@/shared/hooks/useChartTheme";

type AgePyramidPoint = {
  label: string;
  value: number;
};

type EnterpriseDashboardAgePyramidProps = {
  title: string;
  subtitle: string;
  data: AgePyramidPoint[];
};

export function EnterpriseDashboardAgePyramid({
  title,
  subtitle,
  data,
}: EnterpriseDashboardAgePyramidProps) {
  const { tick } = useChartTheme();

  return (
    <div className="theme-card flex h-full flex-col p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          <p className="mt-1 text-xs text-muted">{subtitle}</p>
        </div>
        <button
          type="button"
          className="text-muted transition-colors hover:text-foreground"
          aria-label="Expand"
        >
          <Expand size={16} />
        </button>
      </div>
      <div className="min-h-[260px] flex-1">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 4, right: 16, left: 4, bottom: 4 }}
          >
            <XAxis
              type="number"
              domain={[0, 40]}
              ticks={[0, 5, 10, 15, 20, 25, 30, 35, 40]}
              tickFormatter={(value) => `${value}%`}
              axisLine={false}
              tickLine={false}
              tick={{ fill: tick, fontSize: 11 }}
            />
            <YAxis
              type="category"
              dataKey="label"
              width={88}
              axisLine={false}
              tickLine={false}
              tick={{ fill: tick, fontSize: 11 }}
            />
            <Bar dataKey="value" fill="#c7d4ef" radius={[0, 8, 8, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
