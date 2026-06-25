import { Menu, LayoutGrid, type LucideIcon } from "lucide-react";

type HeaderActionItem = {
  id: string;
  icon: LucideIcon;
  labelKey: "menu" | "grid" | "notifications";
  badge?: number;
  badgeColor?: "blue" | "pink";
};

export const headerConfig = {
  leftActions: [
    { id: "menu", icon: Menu, labelKey: "menu" },
    { id: "grid", icon: LayoutGrid, labelKey: "grid" },
  ] satisfies HeaderActionItem[],
};

export type HeaderActionConfig = HeaderActionItem;
