import { List } from "lucide-react";

type CareTypeRow = {
  type: string;
  quantity: number;
  price: string;
};

type EnterpriseDashboardCareTypesProps = {
  title: string;
  columns: {
    type: string;
    quantity: string;
    price: string;
  };
  rows: CareTypeRow[];
};

export function EnterpriseDashboardCareTypes({
  title,
  columns,
  rows,
}: EnterpriseDashboardCareTypesProps) {
  return (
    <div className="theme-card flex h-full flex-col p-5">
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-soft text-purple">
          <List size={18} />
        </div>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[320px]">
          <thead>
            <tr className="border-b border-border">
              <th className="px-2 py-2 text-left text-[11px] font-semibold uppercase tracking-wide text-muted">
                {columns.type}
              </th>
              <th className="px-2 py-2 text-right text-[11px] font-semibold uppercase tracking-wide text-muted">
                {columns.quantity}
              </th>
              <th className="px-2 py-2 text-right text-[11px] font-semibold uppercase tracking-wide text-muted">
                {columns.price}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.type} className="border-b border-border last:border-0">
                <td className="px-2 py-2.5 text-sm text-foreground">{row.type}</td>
                <td className="px-2 py-2.5 text-right text-sm text-foreground">{row.quantity}</td>
                <td className="px-2 py-2.5 text-right text-sm text-foreground">{row.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
