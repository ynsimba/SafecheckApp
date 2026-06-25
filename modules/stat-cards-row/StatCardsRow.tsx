"use client";

import { TotalFollowers } from "@/modules/total-followers";
import { TotalIncome } from "@/modules/total-income";
import { CurrentBalance } from "@/modules/current-balance";

export function StatCardsRow() {
  return (
    <div className="col-span-3 grid grid-cols-3 gap-5">
      <TotalFollowers />
      <TotalIncome />
      <CurrentBalance />
    </div>
  );
}
