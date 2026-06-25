import type { AccountType } from "./auth";

export const hospitalBrand = {
  logo: "/mdn.png",
  profile: "/mdn-2.png",
  alt: "Medecin de nuit",
} as const;

export const accountProfileImages: Partial<Record<AccountType, string>> = {
  admin: "/EK.PNG",
  hospital: hospitalBrand.profile,
};
