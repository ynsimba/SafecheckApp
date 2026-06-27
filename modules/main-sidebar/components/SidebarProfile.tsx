import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { AppImage as Image } from "@/shared/ui/AppImage";
import { LogOut, RefreshCw } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { BrandImage } from "@/shared/ui/BrandImage";
import {
  clearSession,
  getStoredAccountType,
   AccountType,
} from "@/modules/safecheck/auth";
import { accountProfileImages, enterpriseBrand, hospitalBrand } from "@/modules/safecheck/branding";
import { cn } from "@/shared/lib/cn";

const roleLabels: Record<AccountType, string> = {
  admin: "ADMIN",
  auditor: "AUDITEUR",
  hospital: "HOPITAL",
  enterprise: "ENTREPRISE",
};

const defaultAvatar = "https://i.pravatar.cc/88?img=12";

export function SidebarProfile() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [accountType, setAccountType] = useState<AccountType | null>(() => {
    if (typeof window === "undefined") return null;
    return getStoredAccountType();
  });
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setAccountType(getStoredAccountType());
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const accountLabel =
    accountType === "hospital"
      ? hospitalBrand.alt.toUpperCase()
      : accountType === "enterprise"
        ? enterpriseBrand.alt.toUpperCase()
        : accountType === "admin"
          ? t.header.userNames.admin
          : accountType
            ? t.safecheck.accountType.types[accountType].title
            : t.header.profile;
  const roleLabel =
    accountType === "hospital"
      ? t.safecheck.accountType.types.hospital.title
      : accountType === "enterprise"
        ? t.safecheck.accountType.types.enterprise.title
        : accountType
          ? roleLabels[accountType]
          : "ADMIN";
  const avatarAlt =
    accountType === "hospital"
      ? hospitalBrand.alt
      : accountType === "enterprise"
        ? enterpriseBrand.alt
        : accountLabel;
  const isBrandAvatar = accountType === "hospital" || accountType === "enterprise";
  const avatarSrc =
    accountType === "enterprise"
      ? enterpriseBrand.profile
      : accountType === "hospital"
        ? hospitalBrand.profile
        : accountType && accountProfileImages[accountType]
          ? accountProfileImages[accountType]
          : defaultAvatar;

  const handleChangeSession = () => {
    clearSession();
    setIsOpen(false);
    navigate("/select-account");
  };

  const handleLogout = () => {
    clearSession();
    setIsOpen(false);
    navigate("/login");
  };

  return (
    <div ref={menuRef} className="relative mb-8 border-b border-white/10 pb-6">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full flex-col items-center gap-3 text-center"
      >
        <div
          className={cn(
            "relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-white/20",
            isOpen && "ring-accent",
          )}
        >
          {isBrandAvatar ? (
            <BrandImage
              src={avatarSrc}
              alt={avatarAlt}
              width={64}
              height={64}
              className="h-full w-full bg-white object-contain object-center p-2"
            />
          ) : (
            <Image
              src={avatarSrc}
              alt={avatarAlt}
              width={64}
              height={64}
              className="h-full w-full object-cover object-center"
            />
          )}
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{accountLabel}</p>
          <p
            className={cn(
              "max-w-[200px] leading-snug text-white/50",
              isBrandAvatar
                ? "font-roboto text-sm font-medium tracking-normal"
                : "text-[10px] font-bold tracking-[0.14em] uppercase",
            )}
          >
            {roleLabel}
          </p>
        </div>
      </button>

      {isOpen && (
        <div className="theme-card absolute left-0 right-0 top-full z-50 mt-3 overflow-hidden p-1.5">
          <button
            type="button"
            onClick={handleChangeSession}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-card-muted"
          >
            <RefreshCw size={16} className="text-primary" />
            {t.header.changeSession}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-card-muted"
          >
            <LogOut size={16} />
            {t.header.logout}
          </button>
        </div>
      )}
    </div>
  );
}
