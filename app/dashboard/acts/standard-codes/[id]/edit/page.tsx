import { EditStandardActCodePage } from "@/modules/safecheck";

type EditStandardActCodeRouteProps = {
  params: Promise<{ id: string }>;
};

export default async function EditStandardActCodeRoute({ params }: EditStandardActCodeRouteProps) {
  const { id } = await params;
  return <EditStandardActCodePage actId={id} />;
}
