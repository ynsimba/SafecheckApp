import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { AppImage as Image } from "@/shared/ui/AppImage";
import { LogOut, RefreshCw } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { ProfileAvatar } from "@/shared/ui/ProfileAvatar";
import {
  clearSession,
  getStoredAccountType,
  AccountType,
} from "@/modules/safecheck/auth";
import { getAccountAvatarInitials, getAccountProfileImage } from "@/modules/safecheck/branding";
import { cn } from "@/shared/lib/cn";

const roleLabels: Record<AccountType, string> = {
  admin: "ADMIN",
  auditor: "AUDITEUR",
  hospital: "HOPITAL",
  enterprise: "ENTREPRISE",
};

export function UserMenu() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [accountType, setAccountType] = useState<AccountType | null>(null);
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

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const accountLabel =
    accountType === "admin"
      ? t.header.userNames.admin
      : accountType === "auditor"
        ? t.header.userNames.auditor
        : accountType
          ? t.safecheck.accountType.types[accountType].title
          : t.header.profile;
  const roleLabel = accountType ? roleLabels[accountType] : "ADMIN";
  const profileImage = getAccountProfileImage(accountType);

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
    <div ref={menuRef} className="relative flex items-center gap-2 border-l border-border pl-2 sm:gap-3 sm:pl-4">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={t.header.profile}
        aria-expanded={isOpen}
        className="flex items-center gap-3 text-left"
      >
        <div className="hidden text-right sm:block">
          <p className="text-sm font-bold text-foreground">{accountLabel}</p>
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
            {roleLabel}
          </p>
        </div>
        <div
          className={cn(
            "relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-primary/20 sm:h-11 sm:w-11",
            isOpen && "ring-primary/50",
          )}
        >
          {profileImage ? (
            <Image
              src={profileImage}
              alt={accountLabel}
              width={44}
              height={44}
              className="h-full w-full object-cover"
            />
          ) : (
            <ProfileAvatar
              initials={getAccountAvatarInitials(accountType)}
              size={44}
              className="h-full w-full"
            />
          )}
        </div>
      </button>

      {isOpen && (
        <div className="card-shadow absolute right-0 top-full z-50 mt-3 w-[min(14rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-card sm:w-56">
          <div className="border-b border-border px-4 py-3">
            <p className="text-sm font-semibold text-foreground">{accountLabel}</p>
            <p className="text-xs text-muted">{t.header.sessionActive}</p>
          </div>

          <div className="p-1.5">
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
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-pink transition-colors hover:bg-pink-soft"
            >
              <LogOut size={16} />
              {t.header.logout}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
