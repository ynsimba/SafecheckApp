"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { mainSidebarConfig } from "./data";
import {
  flattenNavEntries,
  isNavEntryActive,
  isParentActive,
} from "./navActive";
import type { NavItem } from "./types";

export function useNavActive() {
  const pathname = usePathname();
  const entries = useMemo(() => flattenNavEntries(mainSidebarConfig), []);

  return {
    isEntryActive: (id: string, href: string) =>
      isNavEntryActive(pathname, id, href, entries),
    isItemActive: (item: NavItem) => {
      if (item.href) {
        return isNavEntryActive(pathname, item.id, item.href, entries);
      }
      return isParentActive(pathname, item, entries);
    },
    isParentActive: (item: NavItem) => isParentActive(pathname, item, entries),
  };
}
