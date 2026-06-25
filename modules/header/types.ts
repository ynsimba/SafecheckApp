import type { LucideIcon } from "lucide-react";

export type HeaderAction = {
  id: string;
  icon: LucideIcon;
  labelKey: string;
  badge?: number;
  badgeColor?: "blue" | "pink";
};

export type HeaderConfig = {
  leftActions: HeaderAction[];
};
