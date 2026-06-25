export type SearchItemType = "page" | "widget";

export type SearchItem = {
  id: string;
  href: string;
  type: SearchItemType;
  labelKey: string;
  categoryKey: string;
  keywords: string[];
};

export type SearchTranslations = {
  placeholder: string;
  noResults: string;
  pages: string;
  widgets: string;
  actions: string;
  indicators: string;
  shortcut: string;
};
