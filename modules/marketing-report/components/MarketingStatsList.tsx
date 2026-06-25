import type { MarketingStat } from "../types";

type MarketingStatsListProps = {
  stats: MarketingStat[];
};

export function MarketingStatsList({ stats }: MarketingStatsListProps) {
  return (
    <div className="space-y-4">
      {stats.map(({ id, label, value, icon: Icon, bg, color }) => (
        <div key={id} className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${bg}`}
          >
            <Icon size={18} className={color} strokeWidth={1.75} />
          </div>
          <div>
            <p className="text-xs text-muted">{label}</p>
            <p className="text-sm font-bold text-foreground">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
