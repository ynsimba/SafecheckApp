import { useState } from "react";
import { getStoredAccountType } from "../auth";
import { BeneficiariesPage } from "./BeneficiariesPage";
import { EnterpriseBeneficiariesPage } from "./EnterpriseBeneficiariesPage";

export function BeneficiariesPageRouter() {
  const [accountType] = useState(() => getStoredAccountType());

  if (accountType === "enterprise") {
    return <EnterpriseBeneficiariesPage />;
  }

  return <BeneficiariesPage />;
}
