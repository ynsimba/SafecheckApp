"use client";

import { useEffect } from "react";
import { X, Sun, Moon, Monitor, Globe, PanelLeft } from "lucide-react";
import { useTheme } from "next-themes";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import type { Locale } from "@/shared/i18n";
import { cn } from "@/shared/lib/cn";
import { useSettings } from "../SettingsProvider";
import type { ThemePreference } from "../types";

const themeOptions: { value: ThemePreference; icon: typeof Sun }[] = [
  { value: "light", icon: Sun },
  { value: "dark", icon: Moon },
  { value: "system", icon: Monitor },
];

const languageOptions: { value: Locale; label: string; flag: string }[] = [
  { value: "en", label: "English", flag: "🇬🇧" },
  { value: "fr", label: "Français", flag: "🇫🇷" },
];

export function SettingsPanel() {
  const { t, locale, setLocale } = useTranslation();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { isOpen, closePanel, sidebarOpen, setSidebarOpen } = useSettings();

  const activeTheme = (theme ?? "system") as ThemePreference;

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePanel();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, closePanel]);

  if (!isOpen) return null;

  const themeLabels: Record<ThemePreference, string> = {
    light: t.settings.themeLight,
    dark: t.settings.themeDark,
    system: t.settings.themeSystem,
  };

  return (
    <>
      <button
        type="button"
        aria-label={t.settings.close}
        className="fixed inset-0 z-50 bg-black/40"
        onClick={closePanel}
      />

      <aside className="card-shadow fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-lg font-semibold text-foreground">{t.settings.title}</h2>
          <button
            type="button"
            onClick={closePanel}
            aria-label={t.settings.close}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-card-muted hover:text-foreground"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <section className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">{t.settings.appearance}</h3>
              <p className="mt-1 text-xs text-muted">{t.settings.theme}</p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {themeOptions.map(({ value, icon: Icon }) => {
                const isActive = activeTheme === value;
                const previewDark = value === "dark" || (value === "system" && resolvedTheme === "dark");

                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setTheme(value)}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border p-3 transition-colors",
                      isActive
                        ? "border-primary bg-primary-soft"
                        : "border-border bg-card-muted hover:border-primary/40"
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-10 w-full items-center justify-center rounded-lg",
                        previewDark ? "bg-slate-800" : "bg-white border border-border"
                      )}
                    >
                      <Icon
                        size={18}
                        className={previewDark ? "text-slate-200" : "text-slate-600"}
                      />
                    </div>
                    <span
                      className={cn(
                        "text-xs font-medium",
                        isActive ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      {themeLabels[value]}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="mt-8 space-y-4">
            <div className="flex items-center gap-2">
              <Globe size={16} className="text-primary" />
              <div>
                <h3 className="text-sm font-semibold text-foreground">{t.settings.language}</h3>
                <p className="text-xs text-muted">{t.settings.languageDescription}</p>
              </div>
            </div>

            <div className="space-y-2">
              {languageOptions.map((option) => {
                const isActive = locale === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setLocale(option.value)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors",
                      isActive
                        ? "border-primary bg-primary-soft"
                        : "border-border hover:border-primary/40 hover:bg-card-muted"
                    )}
                  >
                    <span className="text-lg">{option.flag}</span>
                    <span
                      className={cn(
                        "text-sm font-medium",
                        isActive ? "text-primary" : "text-foreground"
                      )}
                    >
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="mt-8 space-y-4">
            <div className="flex items-center gap-2">
              <PanelLeft size={16} className="text-primary" />
              <div>
                <h3 className="text-sm font-semibold text-foreground">{t.settings.layout}</h3>
                <p className="text-xs text-muted">{t.settings.sidebarExpanded}</p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={sidebarOpen}
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="flex w-full items-center justify-between rounded-xl border border-border bg-card-muted px-4 py-3 transition-colors hover:border-primary/40"
            >
              <span className="text-sm font-medium text-foreground">
                {t.settings.sidebarExpanded}
              </span>
              <span
                className={cn(
                  "relative h-6 w-11 rounded-full transition-colors",
                  sidebarOpen ? "bg-primary" : "bg-border"
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                    sidebarOpen ? "left-[22px]" : "left-0.5"
                  )}
                />
              </span>
            </button>
          </section>
        </div>
      </aside>
    </>
  );
}
