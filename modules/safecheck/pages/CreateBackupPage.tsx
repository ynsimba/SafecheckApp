import { useTranslation } from "@/shared/providers/LanguageProvider";
import { useToast } from "@/shared/providers/ToastProvider";
import { Breadcrumbs } from "../components/Breadcrumbs";

function downloadSqlBackup() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const content = [
    "-- Safecheck RDC — sauvegarde SQL",
    `-- Généré le : ${new Date().toLocaleString("fr-FR")}`,
    "",
    "-- Contenu de démonstration (à remplacer par l'export réel de la base de données)",
    "BEGIN;",
    "COMMIT;",
    "",
  ].join("\n");

  const blob = new Blob([content], { type: "application/sql;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `safecheck-backup-${timestamp}.sql`;
  link.click();
  URL.revokeObjectURL(url);
}

export function CreateBackupPage() {
  const { t } = useTranslation();
  const { showToast } = useToast();

  const handleExport = () => {
    downloadSqlBackup();
    showToast({ message: t.safecheck.system.backup.exportSuccess, variant: "success" });
  };

  return (
    <>
      <Breadcrumbs homeHref="/dashboard/admin" items={[{ label: t.safecheck.nav.backup }]} />

      <div className="theme-card p-6">
        <p className="text-sm text-muted">{t.safecheck.system.backup.exportInstruction}</p>
        <button
          type="button"
          onClick={handleExport}
          className="mt-5 rounded-lg bg-purple px-5 py-2.5 text-sm font-medium text-white shadow-[var(--shadow-sm)] transition-colors hover:bg-purple/90"
        >
          {t.safecheck.system.backup.exportButton}
        </button>
      </div>
    </>
  );
}
