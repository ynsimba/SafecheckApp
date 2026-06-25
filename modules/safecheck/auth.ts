export const ACCOUNT_STORAGE_KEY = "safecheck-account-type";

export type AccountType = "admin" | "auditor" | "hospital" | "enterprise";

export const accountRoutes: Record<AccountType, string> = {
  admin: "/dashboard/admin",
  auditor: "/dashboard/auditor",
  hospital: "/dashboard/hospital",
  enterprise: "/dashboard/enterprise",
};

export function getStoredAccountType(): AccountType | null {
  if (typeof window === "undefined") return null;
  const value = localStorage.getItem(ACCOUNT_STORAGE_KEY);
  if (value === "admin" || value === "auditor" || value === "hospital" || value === "enterprise") {
    return value;
  }
  return null;
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACCOUNT_STORAGE_KEY);
}

export function getAccountTypeRoute(type: AccountType): string {
  return accountRoutes[type];
}
