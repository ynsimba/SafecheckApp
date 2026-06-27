import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { AppImage as Image } from "@/shared/ui/AppImage";
import { LogOut, RefreshCw } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import {
  clearSession,
  getStoredAccountType,
   AccountType,
} from "@/modules/safecheck/auth";
import { cn } from "@/shared/lib/cn";

const roleLabels: Record<AccountType, string> = {
  admin: "ADMIN",
  auditor: "AUDITEUR",
  hospital: "HOPITAL",
  enterprise: "ENTREPRISE",
};

const profileAvatars: Partial<Record<AccountType, string>> = {
  admin: "/EK.PNG",
};

const defaultAvatar = "https://i.pravatar.cc/88?img=12";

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
      : accountType
        ? t.safecheck.accountType.types[accountType].title
        : t.header.profile;
  const roleLabel = accountType ? roleLabels[accountType] : "ADMIN";
  const avatarSrc =
    accountType && profileAvatars[accountType]
      ? profileAvatars[accountType]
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
    <div ref={menuRef} className="relative flex items-center gap-3 border-l border-border pl-4">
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
            "relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-primary/20",
            isOpen && "ring-primary/50",
          )}
        >
          <Image
            src={avatarSrc}
            alt={accountLabel}
            width={44}
            height={44}
            className="h-full w-full object-cover"
          />
        </div>
      </button>

      {isOpen && (
        <div className="card-shadow absolute right-0 top-full z-50 mt-3 w-56 overflow-hidden rounded-2xl border border-border bg-card">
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
