import { useState } from "react";
import { getStoredAccountType } from "../auth";
import { AdmissionsPage } from "./AdmissionsPage";
import { EnterpriseAdmissionsPage } from "./EnterpriseAdmissionsPage";
import { HospitalAdmissionsPage } from "./HospitalAdmissionsPage";

export function AdmissionsPageRouter() {
  const [accountType] = useState(() => getStoredAccountType());

  if (accountType === "enterprise") {
    return <EnterpriseAdmissionsPage />;
  }

  if (accountType === "hospital") {
    return <HospitalAdmissionsPage />;
  }

  return <AdmissionsPage />;
}
