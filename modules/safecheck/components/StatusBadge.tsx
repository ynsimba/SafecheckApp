import type { BadgeVariant } from "../types";
import { cn } from "@/shared/lib/cn";

const variants: Record<BadgeVariant, string> = {
  success: "bg-green text-white",
  warning: "bg-yellow text-white",
  danger: "bg-pink text-white",
  info: "bg-teal text-white",
  purple: "bg-purple-soft text-purple",
  neutral: "bg-card-muted text-muted-foreground",
};

type StatusBadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

export function StatusBadge({ children, variant = "neutral", className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
