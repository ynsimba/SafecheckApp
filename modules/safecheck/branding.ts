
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
  hospital: hospitalBrand.profile,
  enterprise: enterpriseBrand.profile,
};
