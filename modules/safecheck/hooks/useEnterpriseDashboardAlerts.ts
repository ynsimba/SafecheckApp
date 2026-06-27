import { useEffect, useRef } from "react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { useToast } from "@/shared/providers/ToastProvider";

const ALERT_DURATION_MS = 5000;

export function useEnterpriseDashboardAlerts() {
  const { showToast } = useToast();
  const { t } = useTranslation();
  const hasShown = useRef(false);

  useEffect(() => {
    if (hasShown.current) return;
    hasShown.current = true;

    const alerts = t.safecheck.dashboard.enterpriseAlerts;

    const invoiceTimer = window.setTimeout(() => {
      showToast({
        title: alerts.invoiceValidated.title,
        message: alerts.invoiceValidated.message,
        variant: "success",
        durationMs: ALERT_DURATION_MS,
      });
    }, 600);

    const budgetTimer = window.setTimeout(() => {
      showToast({
        title: alerts.budgetCumulative.title,
        message: alerts.budgetCumulative.message,
        variant: "warning",
        durationMs: ALERT_DURATION_MS,
      });
    }, 1800);

    const outOfPackageTimer = window.setTimeout(() => {
      showToast({
        title: alerts.budgetOutOfPackage.title,
        message: alerts.budgetOutOfPackage.message,
        variant: "warning",
        durationMs: ALERT_DURATION_MS,
      });
    }, 3000);

    return () => {
      window.clearTimeout(invoiceTimer);
      window.clearTimeout(budgetTimer);
      window.clearTimeout(outOfPackageTimer);
    };
  }, [showToast, t]);
}
