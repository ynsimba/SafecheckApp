import { useState } from "react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { usePageActions } from "@/shared/hooks/usePageActions";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FormField, inputClass } from "../components/FormField";
import { enterpriseCompanyProfile } from "../data";

export function EnterpriseCompanyProfilePage() {
  const { t } = useTranslation();
  const labels = t.safecheck.settingsPage.companyProfile;
  const { showToast } = usePageActions();

  const [companyName, setCompanyName] = useState(enterpriseCompanyProfile.name);

  const handleSave = () => {
    showToast(t.actions.saved);
  };

  return (
    <>
      <Breadcrumbs
        homeHref="/dashboard/enterprise"
        items={[
          { label: t.safecheck.nav.settings },
          { label: labels.pageTitle },
        ]}
      />

      <div className="theme-card p-6">
        <h2 className="mb-6 text-base font-semibold text-foreground">{labels.sectionTitle}</h2>

        <FormField label={labels.fields.companyName}>
          <input
            value={companyName}
            onChange={(event) => setCompanyName(event.target.value)}
            className={inputClass}
          />
        </FormField>

        <div className="mt-8">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            {labels.save}
          </button>
        </div>
      </div>
    </>
  );
}
