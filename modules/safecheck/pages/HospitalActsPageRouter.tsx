import { useState } from "react";
import { getStoredAccountType } from "../auth";
import { HospitalActsPage } from "./HospitalActsPage";
import { HospitalMedicalActsPage } from "./HospitalMedicalActsPage";

export function HospitalActsPageRouter() {
  const [accountType] = useState(() => getStoredAccountType());

  if (accountType === "hospital") {
    return <HospitalMedicalActsPage />;
  }

  return <HospitalActsPage />;
}
