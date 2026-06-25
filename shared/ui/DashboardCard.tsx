import { CardShell } from "@/shared/ui/CardShell";
import { CardMenu } from "@/shared/ui/CardMenu";

type DashboardCardProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
  showMenu?: boolean;
};

export function DashboardCard({
  title,
  children,
  className,
  showMenu = true,
}: DashboardCardProps) {
  return (
    <CardShell className={className}>
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-muted">{title}</p>
        {showMenu && <CardMenu />}
      </div>
      <div className="mt-4">{children}</div>
    </CardShell>
  );
}
