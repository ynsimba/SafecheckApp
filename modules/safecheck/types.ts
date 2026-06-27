export type BadgeVariant = "success" | "warning" | "danger" | "info" | "purple" | "neutral";

export type TableColumn<T> = {
  key: string;
  header: string;
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  render: (row: T) => React.ReactNode;
};

export type SelectOption = {
  value: string;
  label: string;
};

export type Employee = {
  id: string;
  photo: string;
  name: string;
  systemId: string;
  companyMatricule: string;
  company: string;
  province: string;
  branch: string;
  status: "active" | "inactive";
};

export type UserAccount = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "auditor" | "enterprise" | "hospital";
  avatar?: string;
  initial: string;
};

export type Provider = {
  id: string;
  commercialName: string;
  type: "HÔPITAL" | "PHARMACIE" | "CABINET MÉDICAL" | "CLINIQUE";
  city: string;
  province: string;
  phone: string;
  email: string;
  status: "active" | "inactive";
};

export type Branch = {
  id: string;
  name: string;
  province: string;
  phone: string;
  email: string;
  status: "active" | "inactive";
};

export type Beneficiary = {
  id: string;
  photo: string;
  name: string;
  relation: string;
  birthDate: string;
  age: string;
  gender: string;
  employee: string;
  matricule: string;
  companyMatricule?: string;
  company: string;
  status: "active" | "inactive";
};

export type AdmissionPatientCandidate = {
  id: string;
  name: string;
  systemId: string;
  type: "employee" | "beneficiary";
  company: string;
  subtitle?: string;
};

export type DisputeStatus = "inProgress" | "resolved" | "rejected" | "closed";

export type Dispute = {
  id: string;
  reference: string;
  invoice: string;
  company: string;
  status: DisputeStatus;
  createdAt: string;
};

export type DisputeListItem = Dispute & {
  displayId: number;
  hospital: string;
  amount: number;
  submittedDate: string;
};

export type Admission = {
  id: string;
  date: string;
  time: string;
  patient: string;
  patientSub: string;
  patientType: "employee" | "beneficiary";
  hospital: string;
  company: string;
  status: "inProgress" | "completed" | "cancelled";
  motif?: string;
};

export type Package = {
  id: string;
  code: string;
  name: string;
  hospital: string;
  company: string;
  monthlyRate: string;
  periodStart: string;
  periodEnd: string;
  includedActs: number;
  excludedActs: number;
  status: "active" | "draft" | "suspended";
};

export type Convention = {
  id: string;
  code: string;
  name: string;
  company: string;
  providerCount: number;
  type: "forfaitaire";
  validityStart: string;
  validityEnd: string;
  budget: number;
  consumptionPct: number;
  status: "active" | "expiring" | "expired";
};

export type StandardActCode = {
  id: string;
  code: string;
  label: string;
  category: string;
  specialty: string;
  description: string;
};

export type StandardDiagnosticCode = {
  id: string;
  code: string;
  label: string;
  type: string;
  description: string;
};

export type HospitalActsSummary = {
  id: string;
  hospital: string;
  actCount: number;
};

export type HospitalActCareType = "nursing" | "consultation" | "surgery" | "imagingLab";

export type HospitalActDetail = {
  id: string;
  hospitalId: string;
  code: string;
  label: string;
  careType: HospitalActCareType;
  costUsd: string;
  delayDays: number;
};

export type HospitalAct = {
  id: string;
  hospital: string;
  code: string;
  label: string;
  hospitalRate: string;
  status: "active" | "inactive";
};

export type ProviderMedicalActCareType =
  | "pharmacy"
  | "nursing"
  | "surgery"
  | "consultation"
  | "imagingLab";

export type ProviderMedicalAct = {
  id: string;
  code: string;
  label: string;
  careType: ProviderMedicalActCareType;
  costUsd: number;
  createdAt: string;
  pendingValidation?: boolean;
};

export type CategoryValidationFilter =
  | "toValidate"
  | "classified"
  | "manuallyValidated"
  | "lowConfidence"
  | "unclassified";

export type CategoryValidation = {
  id: string;
  code: string;
  label: string;
  hospital: string;
  filterStatus: CategoryValidationFilter;
  proposedCategory: string;
  confidence: number;
  confidenceSource: "rule" | "ai";
  selectedCategory: string;
};

export type AuthorizationRequest = {
  id: string;
  patient: string;
  patientId: string;
  packageCode: string;
  packageRef: string;
  hospital: string;
  company: string;
  urgency: "normal" | "urgent";
  date: string;
  status: "pending" | "approved" | "rejected";
};

export type DashboardStat = {
  id: string;
  labelKey: string;
  value: string;
  footer?: string;
  footerColor?: string;
  icon: string;
  color: string;
  bg: string;
};

export type InvoiceOption = {
  value: string;
  label: string;
};

export type InvoiceStatus = "pending" | "approved" | "rejected";

export type InvoiceReviewStatus = "inReview" | "pendingAudit" | "submitted";

export type InvoiceDisplayStatus = InvoiceReviewStatus | "approved" | "rejected";

export type Invoice = {
  id: string;
  displayId: number;
  reference: string;
  hospital: string;
  company: string;
  amount: number;
  submittedDate: string;
  period: string;
  delayDays: number;
  status: InvoiceStatus;
  reviewStatus: InvoiceReviewStatus;
  createdAt: string;
  fileName: string;
  urgent: boolean;
};

export type InvoiceMedicalAct = {
  id: string;
  code: string;
  label: string;
  cost: number;
  date: string;
};

export type EnterpriseInvoiceDetail = {
  displayId: number;
  patientEmployee: string | null;
  company: string;
  hospital: string;
  treatmentType: "forfaitaire" | "standard";
  invoiceNature: "forfait_mensuel" | "classique";
  providerReference: string;
  periodStart: string;
  periodEnd: string;
  submissionNotes: string;
  medicalActs: InvoiceMedicalAct[];
  totalAmount: number;
  coveredAmount: number;
  submittedAt: string;
  status: Extract<InvoiceDisplayStatus, "submitted" | "inReview" | "approved">;
  fileName: string;
};

export type MessageSender = "me" | "them";

export type ChatMessage = {
  id: string;
  threadId: string;
  sender: MessageSender;
  content: string;
  time: string;
  date: string;
};

export type MessageThread = {
  id: string;
  name: string;
  subtitle: string;
  avatar?: string;
  avatarFallback: string;
  lastMessage: string;
  lastMessageAt: string;
  lastMessageDate: string;
  unreadCount: number;
  online?: boolean;
};

export type EnterpriseUserProfile = {
  photo: string;
  username: string;
  email: string;
  companyName: string;
  shortName: string;
  address: string;
  phone: string;
};

export type EnterpriseCompanyProfile = {
  name: string;
};
