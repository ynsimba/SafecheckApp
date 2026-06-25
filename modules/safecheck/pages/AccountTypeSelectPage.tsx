"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Shield,
  Search,
  Building2,
  Briefcase,
  ArrowRight,
  ChevronLeft,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { SafecheckLogo } from "../components/SafecheckLogo";
import { cn } from "@/shared/lib/cn";
import {
  ACCOUNT_STORAGE_KEY,
  accountRoutes,
  type AccountType,
} from "../auth";

const accountConfig: {
  id: AccountType;
  icon: typeof Shield;
  color: string;
  bg: string;
  border: string;
}[] = [
  {
    id: "admin",
    icon: Shield,
    color: "text-primary",
    bg: "bg-primary-soft",
    border: "border-primary",
  },
  {
    id: "auditor",
    icon: Search,
    color: "text-primary",
    bg: "bg-primary-soft",
    border: "border-primary",
  },
  {
    id: "hospital",
    icon: Building2,
    color: "text-accent-foreground",
    bg: "bg-accent-soft",
    border: "border-accent",
  },
  {
    id: "enterprise",
    icon: Briefcase,
    color: "text-accent-foreground",
    bg: "bg-accent-soft",
    border: "border-accent",
  },
];

export function AccountTypeSelectPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const [selected, setSelected] = useState<AccountType | null>(null);

  const handleContinue = () => {
    if (!selected) return;
    localStorage.setItem(ACCOUNT_STORAGE_KEY, selected);
    router.push(accountRoutes[selected]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="bg-sidebar-bg px-6 py-5">
        <SafecheckLogo size="lg" variant="onDark" />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-3xl text-center">
          <h1 className="text-2xl font-bold text-foreground">{t.safecheck.accountType.title}</h1>
          <p className="mt-2 text-sm text-muted">{t.safecheck.accountType.subtitle}</p>
        </div>

        <div className="mt-10 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          {accountConfig.map(({ id, icon: Icon, color, bg, border }) => {
            const isSelected = selected === id;
            const labels = t.safecheck.accountType.types[id];

            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelected(id)}
                className={cn(
                  "theme-card group border-2 p-6 text-left transition-all hover:-translate-y-0.5",
                  isSelected ? `${border} ring-2 ring-accent/40` : "border-border hover:border-accent/40",
                )}
              >
                <div className="flex items-start justify-between">
                  <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl", bg)}>
                    <Icon size={24} className={color} strokeWidth={1.75} />
                  </div>
                  {isSelected && (
                    <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-semibold uppercase text-accent-foreground">
                      {t.safecheck.accountType.selected}
                    </span>
                  )}
                </div>
                <h2 className="mt-4 text-base font-semibold text-foreground">{labels.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{labels.description}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex w-full max-w-3xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link
            href="/login"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ChevronLeft size={16} />
            {t.safecheck.accountType.backToLogin}
          </Link>

          <button
            type="button"
            onClick={handleContinue}
            disabled={!selected}
            className={cn(
              "flex h-12 items-center gap-2 rounded-full px-8 text-sm font-semibold transition-colors",
              selected
                ? "bg-accent text-accent-foreground hover:bg-accent/90"
                : "cursor-not-allowed bg-muted text-white",
            )}
          >
            {t.safecheck.accountType.continue}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
