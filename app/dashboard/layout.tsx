import { AppPageLayout } from "@/modules/dashboard-shell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppPageLayout>{children}</AppPageLayout>;
}
