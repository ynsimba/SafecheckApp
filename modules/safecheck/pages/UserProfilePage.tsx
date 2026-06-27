import { useState } from "react";
import { AppImage as Image } from "@/shared/ui/AppImage";
import {
  Lock,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Save,
  User,
} from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { usePageActions } from "@/shared/hooks/usePageActions";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FormField, inputClass } from "../components/FormField";
import { cn } from "@/shared/lib/cn";

type ProfileTab = "information" | "security";

export type UserProfilePageConfig = {
  homeHref: string;
  initialProfile: EnterpriseUserProfile;
  badge: string;
  companySectionTitle?: string;
  companyNameLabel?: string;
};

type UserProfilePageProps = {
  config: UserProfilePageConfig;
};

export function UserProfilePage({ config }: UserProfilePageProps) {
  const { t } = useTranslation();
  const labels = t.safecheck.settingsPage.userProfile;
  const { showToast } = usePageActions();
  const { homeHref, initialProfile, badge, companySectionTitle, companyNameLabel } = config;

  const [activeTab, setActiveTab] = useState<ProfileTab>("information");
  const [form, setForm] = useState(initialProfile);
  const [fileName, setFileName] = useState(labels.noFileSelected);
  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const updateField = <K extends keyof EnterpriseUserProfile>(
    key: K,
    value: EnterpriseUserProfile[K],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleReset = () => {
    setForm(initialProfile);
    setFileName(labels.noFileSelected);
    setSecurity({ currentPassword: "", newPassword: "", confirmPassword: "" });
  };

  const handleSave = () => {
    showToast(t.actions.saved);
  };

  return (
    <>
      <Breadcrumbs homeHref={homeHref} items={[{ label: labels.pageTitle }]} />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[300px_1fr]">
        <aside className="theme-card p-5">
          <div className="flex flex-col items-center text-center">
            <Image
              src={form.photo}
              alt={form.shortName}
              width={88}
              height={88}
              className="h-20 w-20 rounded-full border-4 border-card object-cover shadow-sm"
            />
            <p className="mt-4 text-lg font-semibold lowercase text-foreground">{form.shortName}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{form.companyName}</p>
            <span className="mt-3 inline-flex rounded-full bg-accent-soft px-3 py-1 text-[11px] font-bold tracking-wide text-accent-foreground">
              {badge}
            </span>
          </div>

          <div className="mt-6 border-t border-border pt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
              {labels.contactTitle}
            </p>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-2.5">
                <Mail size={15} className="mt-0.5 shrink-0 text-primary" />
                <span className="break-all">{form.email}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone size={15} className="mt-0.5 shrink-0 text-primary" />
                <span>{form.phone}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
                <span>{form.address}</span>
              </div>
            </div>
          </div>
        </aside>

        <div className="theme-card overflow-hidden">
          <div className="border-b border-border px-5 pt-4">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("information")}
                className={cn(
                  "inline-flex items-center gap-2 rounded-t-lg px-4 py-2.5 text-sm font-medium transition-colors",
                  activeTab === "information"
                    ? "bg-primary text-white"
                    : "text-muted-foreground hover:bg-card-muted",
                )}
              >
                <User size={15} />
                {labels.tabs.information}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("security")}
                className={cn(
                  "inline-flex items-center gap-2 rounded-t-lg px-4 py-2.5 text-sm font-medium transition-colors",
                  activeTab === "security"
                    ? "bg-primary text-white"
                    : "text-muted-foreground hover:bg-card-muted",
                )}
              >
                <Lock size={15} />
                {labels.tabs.security}
              </button>
            </div>
          </div>

          <div className="p-5 md:p-6">
            {activeTab === "information" ? (
              <div className="space-y-8">
                <section>
                  <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted">
                    {labels.sections.userAccount}
                  </h2>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField label={labels.fields.username}>
                      <input
                        value={form.username}
                        onChange={(event) => updateField("username", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label={labels.fields.email}>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(event) => updateField("email", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                  </div>
                </section>

                <section>
                  <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted">
                    {companySectionTitle ?? labels.sections.companyInfo}
                  </h2>
                  <div className="space-y-4">
                    <FormField label={companyNameLabel ?? labels.fields.companyName}>
                      <input
                        value={form.companyName}
                        onChange={(event) => updateField("companyName", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label={labels.fields.address}>
                      <input
                        value={form.address}
                        onChange={(event) => updateField("address", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                    <div className="md:w-1/2">
                      <FormField label={labels.fields.phone}>
                        <input
                          value={form.phone}
                          onChange={(event) => updateField("phone", event.target.value)}
                          className={inputClass}
                        />
                      </FormField>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted">
                    {labels.sections.profilePhoto}
                  </h2>
                  <FormField label={labels.fields.profilePhoto}>
                    <label className="flex cursor-pointer flex-wrap items-center gap-3">
                      <span className="inline-flex rounded-lg border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted">
                        {labels.chooseFile}
                      </span>
                      <span className="text-sm text-muted">{fileName}</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png"
                        className="hidden"
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          setFileName(file?.name ?? labels.noFileSelected);
                        }}
                      />
                    </label>
                    <p className="mt-2 text-xs text-muted">{labels.photoHint}</p>
                  </FormField>
                </section>
              </div>
            ) : (
              <section>
                <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted">
                  {labels.sections.security}
                </h2>
                <div className="grid max-w-2xl grid-cols-1 gap-4">
                  <FormField label={labels.fields.currentPassword}>
                    <input
                      type="password"
                      value={security.currentPassword}
                      onChange={(event) =>
                        setSecurity((current) => ({
                          ...current,
                          currentPassword: event.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </FormField>
                  <FormField label={labels.fields.newPassword}>
                    <input
                      type="password"
                      value={security.newPassword}
                      onChange={(event) =>
                        setSecurity((current) => ({
                          ...current,
                          newPassword: event.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </FormField>
                  <FormField label={labels.fields.confirmPassword}>
                    <input
                      type="password"
                      value={security.confirmPassword}
                      onChange={(event) =>
                        setSecurity((current) => ({
                          ...current,
                          confirmPassword: event.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </FormField>
                </div>
              </section>
            )}

            <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-5">
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
              >
                <Save size={16} />
                {activeTab === "security" ? labels.updatePassword : labels.save}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
              >
                <RotateCcw size={16} />
                {labels.reset}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
