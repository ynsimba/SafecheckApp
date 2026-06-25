"use client";

import { AdminKeyIndicators, AdminQuickLinks } from "../components/admin-widgets/AdminDashboardSections";
import { InvoiceDistributionChart } from "../components/admin-widgets/InvoiceDistributionChart";
import { MonthlyVolumeChart } from "../components/admin-widgets/MonthlyVolumeChart";
import { SystemStatsWidget } from "../components/admin-widgets/SystemStatsWidget";
import { RecentActivityWidget } from "../components/admin-widgets/RecentActivityWidget";
import { PlatformMetricsWidget } from "../components/admin-widgets/PlatformMetricsWidget";
import { SubmittedInvoicesTable } from "../components/admin-widgets/SubmittedInvoicesTable";

export function AdminDashboardPage() {
  return (
    <>
      <AdminKeyIndicators />
      <AdminQuickLinks />

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <InvoiceDistributionChart />
        <MonthlyVolumeChart />
      </div>

      <SystemStatsWidget />

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <RecentActivityWidget />
        <PlatformMetricsWidget />
      </div>

      <SubmittedInvoicesTable />
    </>
  );
}
