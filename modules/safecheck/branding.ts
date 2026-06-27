import type { AccountType } from "./auth";

export const hospitalBrand = {
  logo: "/mdn.png",
  profile: "/mdn-2.png",
  alt: "Medecin de nuit",
} as const;

export const enterpriseBrand = {
  logo: "/CEEC.jpg",
  profile: "/CEEC.jpg",
  alt: "CEEC",
} as const;

export const accountProfileImages: Partial<Record<AccountType, string>> = {
  admin: "/EK.PNG",
};

export const accountAvatarInitials: Record<AccountType, string> = {
  admin: "EK",
  auditor: "GM",
  hospital: "MD",
  enterprise: "CE",
};

export function getAccountAvatarInitials(accountType: AccountType | null) {
  if (!accountType) return "SC";
  return accountAvatarInitials[accountType];
}

export function getAccountProfileImage(accountType: AccountType | null) {
  if (!accountType) return undefined;
  return accountProfileImages[accountType];
}
