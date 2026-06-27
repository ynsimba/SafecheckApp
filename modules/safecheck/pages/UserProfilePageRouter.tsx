import { useMemo, useState } from "react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { getStoredAccountType } from "../auth";
import { enterpriseUserProfile, hospitalUserProfile } from "../data";
import { UserProfilePage } from "./UserProfilePage";

export function UserProfilePageRouter() {
  const { t } = useTranslation();
  const [accountType] = useState(() => getStoredAccountType());
  const labels = t.safecheck.settingsPage.userProfile;

  const config = useMemo(() => {
    if (accountType === "hospital") {
      const hospitalLabels = labels.hospital;
      return {
        homeHref: "/dashboard/hospital",
        initialProfile: hospitalUserProfile,
        badge: hospitalLabels.badge,
        companySectionTitle: hospitalLabels.sections.providerInfo,
        companyNameLabel: hospitalLabels.fields.providerName,
      };
    }

    return {
      homeHref: "/dashboard/enterprise",
      initialProfile: enterpriseUserProfile,
      badge: labels.badge,
    };
  }, [accountType, labels]);

  return <UserProfilePage config={config} />;
}
