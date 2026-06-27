import { useState } from "react";
import { getStoredAccountType } from "../auth";
import { EnterpriseInvoiceDetailPage } from "./EnterpriseInvoiceDetailPage";

type InvoiceDetailPageRouterProps = {
  displayId: number;
};

export function InvoiceDetailPageRouter({ displayId }: InvoiceDetailPageRouterProps) {
  const [accountType] = useState(() => getStoredAccountType());

  if (accountType === "enterprise") {
    return <EnterpriseInvoiceDetailPage displayId={displayId} />;
  }

  return <EnterpriseInvoiceDetailPage displayId={displayId} />;
}
