import { Link } from "react-router-dom";
import { FileText, PlusSquare, UserPlus, Users } from "lucide-react";
import { cn } from "@/shared/lib/cn";

type QuickAccessItem = {
  id: "admissions" | "invoices" | "agents" | "beneficiaries";
  href: string;
  label: string;
};

type EnterpriseDashboardQuickAccessProps = {
  items: QuickAccessItem[];
  activeId: string;
  onSelect: (id: string) => void;
};

const iconConfig = {
  admissions: { icon: PlusSquare, className: "bg-purple-soft text-purple" },
  invoices: { icon: FileText, className: "bg-primary-soft text-primary" },
  agents: { icon: UserPlus, className: "bg-teal-soft text-green" },
  beneficiaries: { icon: Users, className: "bg-yellow-soft text-yellow" },
} as const;

export function EnterpriseDashboardQuickAccess({
  items,
  activeId,
  onSelect,
}: EnterpriseDashboardQuickAccessProps) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {items.map((item) => {
        const config = iconConfig[item.id];
        const Icon = config.icon;
        const isActive = activeId === item.id;

        return (
          <Link
            key={item.id}
            to={item.href}
            onClick={() => onSelect(item.id)}
            className={cn(
              "theme-card flex min-h-[120px] flex-col items-center justify-center gap-3 p-6 text-center transition-all hover:shadow-[var(--shadow-sm)]",
              isActive && "border-2 border-primary shadow-[var(--shadow-sm)]",
            )}
          >
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-full",
                config.className,
              )}
            >
              <Icon size={22} />
            </div>
            <span className="text-sm font-medium text-foreground">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
