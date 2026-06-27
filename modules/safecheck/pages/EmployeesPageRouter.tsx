import { useState } from "react";
import { getStoredAccountType } from "../auth";
import { EmployeesPage } from "./EmployeesPage";
import { EnterpriseEmployeesPage } from "./EnterpriseEmployeesPage";

export function EmployeesPageRouter() {
  const [accountType] = useState(() => getStoredAccountType());

  if (accountType === "enterprise") {
    return <EnterpriseEmployeesPage />;
  }

  return <EmployeesPage />;
}
