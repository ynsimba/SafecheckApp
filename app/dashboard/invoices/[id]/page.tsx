import { InvoiceDetailPageRouter } from "@/modules/safecheck/pages/InvoiceDetailPageRouter";

type InvoiceDetailRouteProps = {
  params: Promise<{ id: string }>;
};

export default async function InvoiceDetailRoute({ params }: InvoiceDetailRouteProps) {
  const { id } = await params;
  const displayId = Number.parseInt(id, 10);

  return <InvoiceDetailPageRouter displayId={Number.isNaN(displayId) ? 0 : displayId} />;
}
