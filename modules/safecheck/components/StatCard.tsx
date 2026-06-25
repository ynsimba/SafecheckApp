"use client";

import Link from "next/link";
import { MoreVertical } from "lucide-react";
import type { DashboardStat } from "../types";
import { cn } from "@/shared/lib/cn";
import {
  FileText,
  Upload,
  Clock,
  CheckCircle,
  Wallet,
  Home,
  XCircle,
  ClipboardList,
  CreditCard,
  Users,
  User,
  PlusCircle,
  DollarSign,
} from "lucide-react";

const iconMap = {
  file: FileText,
  upload: Upload,
  clock: Clock,
  check: CheckCircle,
  wallet: Wallet,
  home: Home,
  x: XCircle,
  clipboard: ClipboardList,
  card: CreditCard,
  users: Users,
  user: User,
  plus: PlusCircle,
  dollar: DollarSign,
};

type StatCardProps = {
  stat: DashboardStat;
  label: string;
  href?: string;
};

function StatCardContent({ stat, label }: StatCardProps) {
  const Icon = iconMap[stat.icon as keyof typeof iconMap] ?? FileText;

  return (
    <>
      <div className="flex items-start justify-between">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", stat.bg)}>
          <Icon size={20} className={stat.color} strokeWidth={1.75} />
        </div>
        <button type="button" className="text-muted hover:text-foreground" tabIndex={-1}>
          <MoreVertical size={18} />
        </button>
      </div>
      <p className="mt-4 text-sm text-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold text-foreground">{stat.value}</p>
      {stat.footer && (
        <p className={cn("mt-2 text-xs", stat.footerColor ?? "text-muted")}>{stat.footer}</p>
      )}
      {!stat.footer && (
        <div className={cn("mt-3 h-2 w-2 rounded-full", stat.bg.replace("-soft", ""))} />
      )}
    </>
  );
}

export function StatCard({ stat, label, href }: StatCardProps) {
  const className =
    "theme-card block p-5 transition-all hover:border-accent/40 hover:shadow-[var(--shadow)]";

  if (href) {
    return (
      <Link href={href} className={className}>
        <StatCardContent stat={stat} label={label} />
      </Link>
    );
  }

  return (
    <div className={`${className} theme-card-interactive`}>
      <StatCardContent stat={stat} label={label} />
    </div>
  );
}
