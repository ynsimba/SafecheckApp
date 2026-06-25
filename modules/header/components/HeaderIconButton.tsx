"use client";

import { useTranslation } from "@/shared/providers/LanguageProvider";
import type { HeaderActionConfig } from "../data";

type HeaderIconButtonProps = {
  action: HeaderActionConfig;
};

const badgeColors = {
  blue: "bg-primary",
  pink: "bg-pink",
};

export function HeaderIconButton({ action }: HeaderIconButtonProps) {
  const { t } = useTranslation();
  const { icon: Icon, labelKey, badge, badgeColor = "blue" } = action;
  const label = t.header[labelKey as "menu" | "grid" | "notifications"];
  const ariaLabel = typeof label === "string" ? label : labelKey;

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className="relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-card-muted"
    >
      <Icon size={20} strokeWidth={1.75} />
      {badge !== undefined && (
        <span
          className={`absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] font-semibold text-white ${badgeColors[badgeColor]}`}
        >
          {badge}
        </span>
      )}
    </button>
  );
}
