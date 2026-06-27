import { useTranslation } from "@/shared/providers/LanguageProvider";
import { enterpriseUserProfile } from "../data";
import { UserProfilePage } from "./UserProfilePage";

export function EnterpriseUserProfilePage() {
  const { t } = useTranslation();
  const labels = t.safecheck.settingsPage.userProfile;

  return (
    <UserProfilePage
      config={{
        homeHref: "/dashboard/enterprise",
        initialProfile: enterpriseUserProfile,
        badge: labels.badge,
      }}
    />
  );
}
