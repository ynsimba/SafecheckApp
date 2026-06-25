import { EditStandardDiagnosticCodePage } from "@/modules/safecheck";

type EditStandardDiagnosticCodeRouteProps = {
  params: Promise<{ id: string }>;
};

export default async function EditStandardDiagnosticCodeRoute({
  params,
}: EditStandardDiagnosticCodeRouteProps) {
  const { id } = await params;
  return <EditStandardDiagnosticCodePage diagnosticId={id} />;
}
