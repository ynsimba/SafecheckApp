import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { useFormSuccess } from "@/shared/hooks/useFormSuccess";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FormField, inputClass, selectClass, textareaClass } from "../components/FormField";
import { getAccountTypeRoute, getStoredAccountType } from "../auth";
import { hospitalDisputeInvoiceOptions, invoiceOptions } from "../data";

export function CreateDisputePage() {
  const { t } = useTranslation();
  const saveSuccess = useFormSuccess();
  const labels = t.safecheck.disputes;
  const fields = labels.fields;

  const [accountType] = useState(() => getStoredAccountType());
  const homeHref = accountType ? getAccountTypeRoute(accountType) : "/dashboard/hospital";

  const invoiceSelectOptions = useMemo(
    () => (accountType === "hospital" ? hospitalDisputeInvoiceOptions : invoiceOptions),
    [accountType],
  );

  const handleSubmit = () => {
    saveSuccess("/dashboard/disputes", t.actions.saved);
  };

  return (
    <>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
        <Breadcrumbs
          homeHref={homeHref}
          items={[
            { label: labels.title, href: "/dashboard/disputes" },
            { label: labels.create },
          ]}
        />
        <Link
          to="/dashboard/disputes"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-card-muted"
        >
          <ArrowLeft size={16} />
          {labels.createForm.backToList}
        </Link>
      </div>

      <div className="theme-card p-5 md:p-6">
        <form
          className="space-y-6"
          onSubmit={(event) => {
            event.preventDefault();
            handleSubmit();
          }}
        >
          <FormField label={fields.invoice}>
            <select className={selectClass} defaultValue="" required>
              <option value="">{fields.invoicePlaceholder}</option>
              {invoiceSelectOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label={fields.title}>
            <input type="text" className={inputClass} required />
          </FormField>

          <FormField label={fields.description}>
            <textarea className={`${textareaClass} min-h-[160px]`} required />
          </FormField>

          <div>
            <button
              type="submit"
              className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
            >
              {labels.submit}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
