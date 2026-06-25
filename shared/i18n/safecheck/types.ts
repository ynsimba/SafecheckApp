export type SafecheckTranslations = {
  filter: string;
  reset: string;
  search: string;
  print: string;
  back: string;
  cancel: string;
  filters: string;
  show: string;
  entries: string;
  items: string;
  searchLabel: string;
  status: { active: string; inactive: string };
  columns: { status: string; actions: string };
  fields: {
    company: string;
    province: string;
    branch: string;
    systemId: string;
    status: string;
  };
  nav: Record<string, string>;
  login: {
    platform: string;
    title: string;
    subtitle: string;
    email: string;
    password: string;
    remember: string;
    submit: string;
    secure: string;
    access: string;
    demo: string;
    tagline: string;
    backToHome: string;
  };
  accountType: {
    title: string;
    subtitle: string;
    continue: string;
    selected: string;
    backToLogin: string;
    types: Record<
      "admin" | "auditor" | "hospital" | "enterprise",
      { title: string; description: string }
    >;
  };
  dashboard: {
    welcome: string;
    adminWelcome: string;
    auditorWelcome: string;
    hospitalWelcome: string;
    enterpriseWelcome: string;
    stats: Record<string, Record<string, string>>;
  };
  adminDashboard: {
    pageTitle: string;
    summary: string;
    badge: string;
    keyIndicators: string;
    admissionsTrend: string;
    admissionsLabel: string;
    invoiceOverview: string;
    requestsOverview: string;
    totalRequests: string;
    platformMetrics: string;
    recentActivity: string;
    ago: string;
    invoiceStatus: Record<string, string>;
    requestStatus: Record<string, string>;
    metrics: Record<string, string>;
    activities: Record<string, string>;
    indicators: Record<string, string>;
    indicatorFooters: Record<string, string>;
    quickLinks: Record<string, string>;
    invoiceDistribution: {
      title: string;
      labels: Record<string, string>;
    };
    monthlyVolume: {
      title: string;
    };
    systemStats: {
      title: string;
      labels: Record<string, string>;
    };
    submittedInvoices: {
      title: string;
      show: string;
      entries: string;
      search: string;
      urgent: string;
      submitted: string;
      download: string;
      previous: string;
      next: string;
      pagination: string;
      columns: Record<string, string>;
    };
  };
  employees: {
    title: string;
    add: string;
    columns: Record<string, string>;
    create: {
      title: string;
      backToList: string;
      cardTitle: string;
      submit: string;
      fields: Record<
        "fullName" | "companyMatricule" | "birthDate" | "gender" | "company" | "assignedHospital" | "position" | "phone" | "email" | "city" | "province",
        string
      >;
      placeholders: Record<
        "fullName" | "companyMatricule" | "birthDate" | "gender" | "company" | "assignedHospital" | "position" | "phone" | "email" | "city" | "province",
        string
      >;
    };
  };
  branchesPage: {
    pageTitle: string;
    listTitle: string;
    newBranch: string;
    search: string;
    searchPlaceholder: string;
    allStatuses: string;
    columns: Record<"name" | "province" | "phone" | "email" | "status" | "actions", string>;
    actions: {
      edit: string;
      deactivate: string;
      delete: string;
    };
    create: {
      title: string;
      cardTitle: string;
      submit: string;
      fields: Record<"name" | "province" | "address" | "phone" | "email" | "status", string>;
      placeholders: Record<"name" | "province" | "address" | "phone" | "email", string>;
    };
  };
  usersPage: {
    title: string;
    addUser: string;
    exportCsv: string;
    create: {
      formTitle: string;
      backToList: string;
      roleHint: string;
      passwordHint: string;
      chooseFile: string;
      noFileSelected: string;
      fileHint: string;
      submit: string;
      fields: Record<"username" | "email" | "role" | "password" | "profilePhoto", string>;
      placeholders: Record<"username" | "email" | "role" | "password", string>;
    };
    filters: {
      role: string;
      username: string;
      email: string;
      allRoles: string;
      usernamePlaceholder: string;
      emailPlaceholder: string;
    };
    table: {
      searchPlaceholder: string;
      columns: Record<string, string>;
    };
    roles: Record<"hospital" | "admin" | "auditor" | "enterprise", string>;
  };
  providers: {
    title: string;
    listTitle: string;
    add: string;
    columns: Record<string, string>;
    fields: Record<string, string>;
    create: {
      title: string;
      backToList: string;
      cardTitle: string;
      baseInfo: string;
      locationInfo: string;
      contactInfo: string;
      contactPersonInfo: string;
      administrativeInfo: string;
      specialtiesHint: string;
      submit: string;
      fields: Record<
        | "commercialName"
        | "providerType"
        | "description"
        | "address"
        | "city"
        | "province"
        | "postalCode"
        | "phone"
        | "email"
        | "website"
        | "contactName"
        | "contactPhone"
        | "contactEmail"
        | "agreementNumber"
        | "rccm"
        | "idNat"
        | "specialties"
        | "status",
        string
      >;
      placeholders: Record<
        | "commercialName"
        | "providerType"
        | "description"
        | "address"
        | "city"
        | "province"
        | "postalCode"
        | "phone"
        | "email"
        | "website"
        | "contactName"
        | "contactPhone"
        | "contactEmail"
        | "agreementNumber"
        | "rccm"
        | "idNat"
        | "specialties",
        string
      >;
    };
  };
  beneficiaries: {
    title: string;
    columns: Record<string, string>;
    fields: Record<string, string>;
  };
  admissions: {
    title: string;
    listTitle: string;
    exportCsv: string;
    searchPlaceholder: string;
    columns: Record<"date" | "patient" | "type" | "hospital" | "company" | "status" | "actions", string>;
    fields: {
      dateFrom: string;
      dateFromHint: string;
      dateTo: string;
      dateToHint: string;
      status: string;
      patientType: string;
      hospital: string;
      company: string;
      allStatuses: string;
      allTypes: string;
      allHospitals: string;
      allCompanies: string;
    };
    patientTypes: Record<"employee" | "beneficiary", string>;
    statuses: Record<"inProgress" | "completed" | "cancelled", string>;
  };
  packages: {
    title: string;
    listTitle: string;
    add: string;
    searchPlaceholder: string;
    exportCsv: string;
    empty: string;
    included: string;
    excluded: string;
    columns: Record<string, string>;
    fields: Record<
      "allStatuses" | "allHospitals" | "allCompanies" | "status" | "hospital" | "company",
      string
    >;
    summary: Record<string, string>;
    pagination: {
      showing: string;
      to: string;
      of: string;
      entries: string;
      previous: string;
      next: string;
    };
    create: {
      title: string;
      backToList: string;
      cancel: string;
      back: string;
      previous: string;
      nextActs: string;
      nextValidation: string;
      submit: string;
      generalInfo: string;
      requiredField: string;
      steps: Record<"information" | "includedActs" | "validation", string>;
      fields: Record<
        "hospital" | "company" | "name" | "monthlyRate" | "periodStart" | "periodEnd" | "description" | "status",
        string
      >;
      placeholders: Record<
        "hospital" | "company" | "name" | "monthlyRate" | "periodStart" | "periodEnd" | "description",
        string
      >;
      statuses: Record<"active" | "draft" | "suspended", string>;
      includedActs: {
        title: string;
        instructions: string;
        available: string;
        included: string;
        outOfPackage: string;
        searchPlaceholder: string;
        selectAll: string;
        deselectAll: string;
        selectedCount: string;
        emptyHospital: string;
      };
      validation: {
        title: string;
        readyMessage: string;
        summary: string;
        statistics: string;
        periodSeparator: string;
        statusDraft: string;
        includedActsBadge: string;
        outOfPackageBadge: string;
        importantNotice: string;
        fields: Record<
          "hospital" | "company" | "packageName" | "monthlyRate" | "period" | "status",
          string
        >;
      };
    };
  };
  conventions: {
    title: string;
    add: string;
    listTitle: string;
    empty: string;
    providersBadge: string;
    validitySeparator: string;
    summary: Record<"total" | "active" | "expiringSoon" | "budgetAlerts", string>;
    fields: Record<
      "status" | "company" | "provider" | "allStatuses" | "allCompanies" | "allProviders",
      string
    >;
    columns: Record<
      | "code"
      | "convention"
      | "company"
      | "providers"
      | "type"
      | "validity"
      | "budget"
      | "consumption"
      | "status"
      | "actions",
      string
    >;
    types: Record<"forfaitaire", string>;
    statuses: Record<"active" | "expiring" | "expired", string>;
    create: {
      title: string;
      back: string;
      backToList: string;
      generalInfo: string;
      contractingParties: string;
      financialParams: string;
      beneficiaryRules: string;
      cancel: string;
      submit: string;
      requiredField: string;
      optional: string;
      fields: Record<
        | "title"
        | "treatmentType"
        | "startDate"
        | "endDate"
        | "description"
        | "specialConditions"
        | "company"
        | "coveredProviders"
        | "coveredProvidersHint"
        | "totalBudget"
        | "individualCeiling"
        | "monthlyPackageAmount"
        | "copayPct"
        | "globalBudgetAlertThreshold"
        | "individualAlertThreshold"
        | "childAgeLimit"
        | "studentChildAgeLimit"
        | "spouseAgeLimit"
        | "maxDependentsPerEmployee"
        | "coveredDependentTypes",
        string
      >;
      placeholders: Record<
        | "title"
        | "treatmentType"
        | "date"
        | "description"
        | "specialConditions"
        | "company"
        | "globalBudgetAlertThreshold"
        | "individualAlertThreshold"
        | "childAgeLimit"
        | "studentChildAgeLimit"
        | "spouseAgeLimit"
        | "maxDependentsPerEmployee",
        string
      >;
      hints: Record<"coveredProviders" | "globalBudgetAlert" | "individualAlert", string>;
      suffixes: Record<"years" | "percent", string>;
      dependentTypes: Record<"spouse" | "children" | "parents" | "other", string>;
      treatmentTypes: Record<"forfaitaire" | "a_la_facture" | "mixte", string>;
    };
  };
  requests: {
    title: string;
    add: string;
    listTitle: string;
    filtersTitle: string;
    searchPlaceholder: string;
    exportCsv: string;
    empty: string;
    urgency: Record<"normal" | "urgent", string>;
    status: Record<"pending" | "approved" | "rejected", string>;
    columns: Record<
      "id" | "patient" | "package" | "hospital" | "company" | "urgency" | "date",
      string
    >;
    fields: Record<"status" | "allStatuses" | "allUrgencies" | "urgency", string>;
    summary: Record<
      "total" | "totalSub" | "pending" | "pendingSub" | "approved" | "approvedSub" | "rejected" | "rejectedSub",
      string
    >;
    pagination: Record<"showing" | "to" | "of" | "entries" | "previous" | "next", string>;
  };
  statistics: {
    dashboardButton: string;
    pageTitle: string;
    summary: string;
    badge: string;
    keyIndicators: string;
    indicators: Record<
      "admissions" | "invoicedAmount" | "avgCost" | "companies" | "hospitals" | "employees",
      string
    >;
    indicatorFooters: Record<
      "thisYear" | "usdYear" | "usd" | "active" | "partners" | "activeEmployees",
      string
    >;
    trends: {
      sectionTitle: string;
      monthlyAdmissions: string;
      monthlyInvoiced: string;
      admissionStatuses: string;
      invoiceStatuses: string;
      topMedicalActs: string;
      last12Months: string;
      months12: string;
      byFrequency2026: string;
      admissionStatusLabels: Record<"pending" | "inProgress" | "completed" | "transferred", string>;
      invoiceStatusLabels: Record<"submitted" | "underReview", string>;
    };
    insights: {
      frequentDiagnostics: string;
      companyExpenses: string;
      topHospitals: string;
      top8: string;
      year2026: string;
      admissionsCount: string;
    };
    charts: string;
    diseaseTitle: string;
    legend: string;
  };
  acts: {
    standardCodes: {
      title: string;
      add: string;
      infoBanner: string;
      exportCsv: string;
      searchPlaceholder: string;
      deleteConfirm: string;
      columns: Record<"code" | "name" | "category" | "specialty" | "description" | "actions", string>;
      create: {
        title: string;
        cardTitle: string;
        submit: string;
        categoryPlaceholder: string;
        fields: Record<"code" | "name" | "category" | "specialty" | "description", string>;
        placeholders: Record<"code" | "name" | "specialty" | "description", string>;
      };
      edit: {
        title: string;
        cardTitle: string;
        submit: string;
        notFound: string;
        categoryPlaceholder: string;
        fields: Record<"code" | "name" | "category" | "specialty" | "description", string>;
        placeholders: Record<"code" | "name" | "specialty" | "description", string>;
      };
    };
    standardDiagnostics: {
      title: string;
      add: string;
      infoBanner: string;
      exportCsv: string;
      searchPlaceholder: string;
      deleteConfirm: string;
      pagination: string;
      previous: string;
      next: string;
      columns: Record<"code" | "name" | "type" | "description" | "actions", string>;
      create: {
        title: string;
        cardTitle: string;
        submit: string;
        typePlaceholder: string;
        fields: Record<"code" | "name" | "type" | "description", string>;
        placeholders: Record<"code" | "name" | "description", string>;
      };
      edit: {
        title: string;
        cardTitle: string;
        submit: string;
        notFound: string;
        typePlaceholder: string;
        fields: Record<"code" | "name" | "type" | "description", string>;
        placeholders: Record<"code" | "name" | "description", string>;
      };
    };
    hospitalActs: {
      title: string;
      infoBanner: string;
      exportCsv: string;
      searchPlaceholder: string;
      noActsConfigured: string;
      actsCount: string;
      view: string;
      pagination: string;
      previous: string;
      next: string;
      actions: {
        validateCategories: string;
        rulesAllGrids: string;
        aiAllGrids: string;
        reclassifyAi: string;
      };
      columns: Record<"hospital" | "actCount" | "actions", string>;
      modal: {
        title: string;
        close: string;
        columns: Record<"code" | "label" | "careType" | "cost" | "delay", string>;
        careTypes: Record<"nursing" | "consultation" | "surgery" | "imagingLab", string>;
      };
    };
    categoryValidation: {
      title: string;
      exportCsv: string;
      applyFilter: string;
      allHospitals: string;
      allCategories: string;
      fields: {
        hospital: string;
        filter: string;
        currentCategory: string;
        search: string;
      };
      searchPlaceholder: string;
      summary: Record<
        "toValidate" | "classified" | "manuallyValidated" | "lowConfidence" | "unclassified",
        string
      >;
      filterStatus: Record<
        "toValidate" | "classified" | "manuallyValidated" | "lowConfidence" | "unclassified",
        string
      >;
      approve: string;
      reject: string;
      processed: string;
      results: {
        title: string;
        hint: string;
        ok: string;
        confidenceSource: Record<"rule" | "ai", string>;
        columns: Record<"hospital" | "code" | "label" | "proposedCategory" | "confidence" | "actions", string>;
      };
    };
  };
  system: {
    backup: { description: string };
    logs: { description: string };
    cache: { description: string };
  };
  disputes: {
    title: string;
    create: string;
    newTitle: string;
    submit: string;
    fields: {
      invoice: string;
      invoicePlaceholder: string;
      invoiceHint: string;
      description: string;
      descriptionPlaceholder: string;
      descriptionHelp: string;
      descriptionItems: readonly string[];
    };
  };
  invoices: {
    billing: string;
    globalTitle: string;
    filtersTitle: string;
    filtersSubtitle: string;
    selectCompany: string;
    month: string;
    year: string;
    dateRange: string;
    startDate: string;
    startDateHint: string;
    endDate: string;
    endDateHint: string;
    systemId: string;
    systemIdHint: string;
    provider: string;
    allProviders: string;
    actType: string;
    generate: string;
    submit: {
      title: string;
      cardTitle: string;
      steps: Record<"provider" | "amounts" | "summary", string>;
      next: string;
      previous: string;
      submit: string;
      success: string;
      viewPending: string;
      summaryTitle: string;
      statusBannerPrefix: string;
      statusBannerStatus: string;
      fields: Record<string, string>;
      summary: Record<string, string>;
    };
    pendingAudit: {
      title: string;
      submitInvoice: string;
      searchPlaceholder: string;
      exportExcel: string;
      exportPdf: string;
      download: string;
      empty: string;
      statuses: Record<"inReview" | "submitted" | "pendingAudit", string>;
      columns: Record<string, string>;
      filters: Record<string, string>;
    };
    all: {
      title: string;
      searchPlaceholder: string;
      exportExcel: string;
      exportPdf: string;
      download: string;
      empty: string;
      allStatuses: string;
      statuses: Record<
        "inReview" | "submitted" | "pendingAudit" | "approved" | "rejected",
        string
      >;
      columns: Record<string, string>;
      actions: {
        view: string;
        edit: string;
      };
    };
    approved: {
      title: string;
      searchPlaceholder: string;
      exportExcel: string;
      exportPdf: string;
      download: string;
      empty: string;
      status: string;
      columns: Record<string, string>;
      actions: {
        view: string;
        edit: string;
      };
    };
    rejected: {
      title: string;
      searchPlaceholder: string;
      exportExcel: string;
      exportPdf: string;
      download: string;
      empty: string;
      status: string;
      columns: Record<string, string>;
      actions: {
        view: string;
        edit: string;
      };
    };
    list: {
      searchPlaceholder: string;
      exportCsv: string;
      view: string;
      empty: string;
      statuses: Record<"pending" | "approved" | "rejected", string>;
      variants: Record<
        "all" | "pending" | "approved" | "rejected",
        { title: string; subtitle: string }
      >;
      columns: Record<string, string>;
      fields: Record<string, string>;
    };
  };
};
