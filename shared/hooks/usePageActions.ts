"use client";

import { useRouter } from "next/navigation";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { useToast } from "@/shared/providers/ToastProvider";
import { exportCsv } from "@/shared/lib/exportCsv";

export function usePageActions() {
  const router = useRouter();
  const { showToast } = useToast();
  const { t } = useTranslation();

  const exportTable = (filename: string, headers: string[], rows: string[][]) => {
    exportCsv(filename, headers, rows);
    showToast(t.actions.exported);
  };

  const printPage = () => {
    window.print();
    showToast(t.actions.printed);
  };

  const notifyDeleted = () => {
    showToast(t.actions.deleted);
  };

  const navigate = (href: string) => {
    router.push(href);
  };

  return { exportTable, printPage, notifyDeleted, navigate, showToast };
}
