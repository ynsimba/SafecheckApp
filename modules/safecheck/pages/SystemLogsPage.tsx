import { useTranslation } from "@/shared/providers/LanguageProvider";
import { cn } from "@/shared/lib/cn";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { systemLogs } from "../data/systemLogs";

export function SystemLogsPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.system.logs;

  return (
    <>
      <Breadcrumbs homeHref="/dashboard/admin" items={[{ label: labels.breadcrumb }]} />

      <div className="theme-card theme-card-static overflow-hidden">
        <div className="border-b border-border px-5 py-4">
          <h2 className="text-sm font-medium text-muted">{labels.historyTitle}</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="safecheck-table w-full min-w-[720px]">
            <thead>
              <tr className="border-b border-border">
                <th className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted">
                  {labels.columns.id}
                </th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted">
                  {labels.columns.date}
                </th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted">
                  {labels.columns.user}
                </th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted">
                  {labels.columns.action}
                </th>
              </tr>
            </thead>
            <tbody>
              {systemLogs.map((log, index) => (
                <tr
                  key={log.id}
                  className={cn(
                    "border-b border-border text-sm text-muted-foreground",
                    index % 2 === 1 && "bg-card-muted/60",
                  )}
                >
                  <td className="px-5 py-3.5">{log.logId}</td>
                  <td className="px-5 py-3.5">{log.date}</td>
                  <td className="px-5 py-3.5">{log.user}</td>
                  <td className="px-5 py-3.5">{log.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
