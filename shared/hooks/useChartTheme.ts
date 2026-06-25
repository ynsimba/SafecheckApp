"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { brand } from "@/shared/lib/safecheckBrand";

export function useChartTheme() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return {
    tick: isDark ? "#b8c5db" : brand.navy,
    inactive: isDark ? brand.navy : "#e9eef6",
    grid: isDark ? brand.navyLight : "#dce3ef",
    expenses: isDark ? brand.navyLight : "#dce3ef",
    tooltipClassName: "chart-tooltip",
  };
}
