import type { MainSidebarConfig } from "./types";

export const mainSidebarConfig: MainSidebarConfig = {
  sections: [
    {
      id: "main",
      items: [
        { id: "dashboard", iconName: "home", href: "/dashboard/admin" },
      ],
    },
    {
      id: "gestion",
      titleKey: "management",
      items: [
        {
          id: "users",
          iconName: "users",
          children: [
            { id: "allAccounts", href: "/dashboard/users" },
            { id: "addUser", href: "/dashboard/users/create" },
          ],
        },
        {
          id: "providers",
          iconName: "building",
          children: [
            { id: "allProviders", href: "/dashboard/providers" },
            { id: "addProvider", href: "/dashboard/providers/create" },
          ],
        },
        {
          id: "employees",
          iconName: "user-cog",
          children: [
            { id: "allEmployees", href: "/dashboard/employees" },
            { id: "addEmployee", href: "/dashboard/employees/create" },
            { id: "beneficiaries", href: "/dashboard/beneficiaries" },
            { id: "branches", href: "/dashboard/branches" },
          ],
        },
        {
          id: "acts",
          iconName: "stethoscope",
          children: [
            { id: "standardActCodes", href: "/dashboard/acts/standard-codes" },
            { id: "standardDiagnosticCodes", href: "/dashboard/acts/standard-diagnostics" },
            { id: "hospitalActs", href: "/dashboard/acts/by-hospital" },
            { id: "categoryValidation", href: "/dashboard/acts/category-validation" },
          ],
        },
      ],
    },
    {
      id: "structure",
      titleKey: "structure",
      items: [
        { id: "admissions", iconName: "plus-square", href: "/dashboard/admissions" },
        {
          id: "invoices",
          iconName: "file-text",
          children: [
            { id: "submitInvoice", href: "/dashboard/invoices/submit" },
            { id: "pendingInvoices", href: "/dashboard/invoices/pending" },
            { id: "allInvoices", href: "/dashboard/invoices" },
            { id: "approvedInvoices", href: "/dashboard/invoices/approved" },
            { id: "rejectedInvoices", href: "/dashboard/invoices/rejected" },
          ],
        },
        {
          id: "statistics",
          iconName: "bar-chart",
          children: [
            { id: "viewStatistics", href: "/dashboard/statistics" },
          ],
        },
      ],
    },
    {
      id: "forfaits",
      titleKey: "packagesSection",
      items: [
        {
          id: "packages",
          iconName: "package",
          children: [
            { id: "allPackages", href: "/dashboard/packages" },
            { id: "createPackage", href: "/dashboard/packages/create" },
          ],
        },
        {
          id: "conventions",
          iconName: "file-text",
          children: [
            { id: "allConventions", href: "/dashboard/conventions" },
            { id: "createConvention", href: "/dashboard/conventions/create" },
          ],
        },
        { id: "requests", iconName: "clipboard", href: "/dashboard/requests" },
      ],
    },
    {
      id: "system",
      titleKey: "systemSection",
      items: [
        { id: "backup", iconName: "file-plus", href: "/dashboard/backup" },
        { id: "systemLogs", iconName: "file-text", href: "/dashboard/system-logs" },
        { id: "cacheManagement", iconName: "settings", href: "/dashboard/cache" },
      ],
    },
  ],
};
