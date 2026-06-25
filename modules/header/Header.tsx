"use client";

import { FullscreenToggle } from "./components/FullscreenToggle";
import { HeaderSettingsMenu } from "./components/HeaderSettingsMenu";
import { NotificationBell } from "@/modules/notifications";
import { SearchBar } from "@/modules/search";
import { useSidebar } from "@/modules/dashboard-shell/SidebarProvider";
import { Menu } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { cn } from "@/shared/lib/cn";

export function Header() {
  const { t } = useTranslation();
  const { toggle } = useSidebar();

  return (
    <header className="sticky top-0 z-30 shrink-0 border-b border-border/60 bg-card px-4 py-4 shadow-[var(--shadow-sm)] sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <div className="hidden flex-1 justify-center lg:flex">
          <SearchBar className="w-full max-w-xl" />
        </div>

        <div className="flex flex-1 justify-center lg:hidden">
          <SearchBar className="w-full max-w-md" />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <FullscreenToggle />
          <NotificationBell />
          <HeaderSettingsMenu />
          <button
            type="button"
            onClick={toggle}
            aria-label={t.header.menu}
            className={cn("rhythm-icon-btn hidden lg:flex")}
          >
            <Menu size={20} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </header>
  );
}
