"use client";

import { Settings } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { useSettings } from "../SettingsProvider";

export function SettingsFab() {
  const { t } = useTranslation();
  const { togglePanel } = useSettings();

  return (
    <button
      type="button"
      onClick={togglePanel}
      aria-label={t.header.settings}
      className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 transition-transform hover:scale-105"
    >
      <Settings size={22} strokeWidth={1.75} />
    </button>
  );
}
