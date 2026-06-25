export type NotificationType =
  | "admission"
  | "invoice"
  | "authorization"
  | "convention"
  | "provider"
  | "employee"
  | "system";

export type NotificationItemKey =
  | "newAdmission"
  | "invoicesPendingReview"
  | "urgentAuthorization"
  | "invoiceApproved"
  | "conventionExpiring"
  | "newProviderRegistered"
  | "systemBackupComplete"
  | "newEmployeeRegistered";

export type Notification = {
  id: string;
  type: NotificationType;
  itemKey: NotificationItemKey;
  read: boolean;
  createdAt: number;
  href?: string;
};

export type NotificationItemContent = {
  title: string;
  message: string;
};

export type NotificationTranslations = {
  title: string;
  markAllRead: string;
  clearAll: string;
  empty: string;
  delete: string;
  justNow: string;
  minutesAgo: string;
  hoursAgo: string;
  yesterday: string;
  items: Record<NotificationItemKey, NotificationItemContent>;
};
