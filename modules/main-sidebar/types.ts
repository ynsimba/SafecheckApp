export type IconName =
  | "home"
  | "users"
  | "building"
  | "user-cog"
  | "stethoscope"
  | "plus-square"
  | "file-text"
  | "bar-chart"
  | "package"
  | "clipboard"
  | "settings"
  | "search"
  | "alert-circle"
  | "file-plus"
  | "message-circle"
  | "message-alert";

export type NavChild = {
  id: import("@/shared/i18n/safecheck/en").SafecheckNavKey;
  href: string;
};

export type NavItem = {
  id: import("@/shared/i18n/safecheck/en").SafecheckNavKey;
  iconName: IconName;
  href?: string;
  children?: NavChild[];
};

export type NavSection = {
  id: string;
  titleKey?: import("@/shared/i18n/safecheck/en").SafecheckNavKey;
  items: NavItem[];
};

export type MainSidebarConfig = {
  sections: NavSection[];
};
