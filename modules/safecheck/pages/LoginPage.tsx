"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail, Lock, Eye, ShieldCheck, Clock, ChevronLeft } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { SafecheckLogo } from "../components/SafecheckLogo";

export function LoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/select-account");
  };

  return (
    <div className="flex min-h-screen bg-background">
      <div className="relative hidden w-1/2 bg-sidebar-bg lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-accent/15" />
        <div className="relative flex h-full flex-col items-center justify-center px-12">
          <SafecheckLogo size="lg" variant="onDark" className="mb-10" />
          <p className="max-w-sm text-center text-lg font-medium text-white/90">
            {t.safecheck.login.tagline}
          </p>
        </div>
      </div>

      <div className="flex w-full flex-col justify-center px-8 py-12 lg:w-1/2 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <a
            href="https://safecheck-rdc.com"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ChevronLeft size={16} />
            {t.safecheck.login.backToHome}
          </a>

          <div className="mb-8 lg:hidden">
            <SafecheckLogo size="lg" />
          </div>

          <p className="text-sm text-muted">{t.safecheck.login.platform}</p>
          <h1 className="mt-2 text-2xl font-bold text-foreground">{t.safecheck.login.title}</h1>
          <p className="mt-1 text-sm text-muted">{t.safecheck.login.subtitle}</p>

          <form onSubmit={handleSubmit} className="theme-card theme-card-static mt-8 space-y-5 p-6">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {t.safecheck.login.email}
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                <input
                  type="email"
                  placeholder="votre@email.com"
                  className="h-12 w-full rounded-full border border-border bg-card-muted pl-10 pr-4 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/25"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {t.safecheck.login.password}
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="h-12 w-full rounded-full border border-border bg-card-muted pl-10 pr-10 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                >
                  <Eye size={18} />
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <input type="checkbox" className="rounded border-border accent-accent" />
              {t.safecheck.login.remember}
            </label>

            <button
              type="submit"
              className="h-12 w-full rounded-full bg-accent text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/25 transition-colors hover:bg-accent/90"
            >
              {t.safecheck.login.submit}
            </button>
          </form>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground shadow-[var(--shadow-sm)]">
              <ShieldCheck size={14} className="text-primary" />
              {t.safecheck.login.secure}
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground shadow-[var(--shadow-sm)]">
              <Clock size={14} className="text-primary" />
              {t.safecheck.login.access}
            </span>
          </div>

          <p className="mt-6 text-center text-xs text-muted">
            <Link href="/select-account" className="font-medium text-primary hover:underline">
              {t.safecheck.login.demo}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
