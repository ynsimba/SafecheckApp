import type { Notification } from "./types";

const now = Date.now();
const minute = 60_000;
const hour = 3_600_000;

export const initialNotifications: Notification[] = [
  {
    id: "1",
    type: "admission",
    itemKey: "newAdmission",
    read: false,
    createdAt: now - 8 * minute,
    href: "/dashboard/admissions",
  },
  {
    id: "2",
    type: "invoice",
    itemKey: "invoicesPendingReview",
    read: false,
    createdAt: now - 25 * minute,
    href: "/dashboard/invoices/pending",
  },
  {
    id: "3",
    type: "authorization",
    itemKey: "urgentAuthorization",
    read: false,
    createdAt: now - 45 * minute,
    href: "/dashboard/requests",
  },
  {
    id: "4",
    type: "invoice",
    itemKey: "invoiceApproved",
    read: false,
    createdAt: now - 2 * hour,
    href: "/dashboard/invoices/approved",
  },
  {
    id: "5",
    type: "convention",
    itemKey: "conventionExpiring",
    read: false,
    createdAt: now - 5 * hour,
    href: "/dashboard/conventions",
  },
  {
    id: "6",
    type: "provider",
    itemKey: "newProviderRegistered",
    read: false,
    createdAt: now - 9 * hour,
    href: "/dashboard/providers",
  },
  {
    id: "7",
    type: "system",
    itemKey: "systemBackupComplete",
    read: true,
    createdAt: now - 24 * hour,
    href: "/dashboard/backup",
  },
  {
    id: "8",
    type: "employee",
    itemKey: "newEmployeeRegistered",
    read: true,
    createdAt: now - 36 * hour,
    href: "/dashboard/employees",
  },
];

export const STORAGE_KEY = "safecheck-notifications";
