import { Link } from "react-router-dom";
import { cn } from "@/shared/lib/cn";

type ClickableCardProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function ClickableCard({ href, children, className }: ClickableCardProps) {
  return (
    <Link
      to={href}
      className={cn(
        "card-shadow block rounded-2xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-[var(--shadow)]",
        className,
      )}
    >
      {children}
    </Link>
  );
}
