"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Lock, Mail, Shield, Upload, User, EyeOff, Check } from "lucide-react";
import { useTranslation } from "@/shared/providers/LanguageProvider";
import { useFormSuccess } from "@/shared/hooks/useFormSuccess";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FormField, inputClass, selectClass } from "../components/FormField";

export function AddUserPage() {
  const { t } = useTranslation();
  const labels = t.safecheck.usersPage.create;
  const saveSuccess = useFormSuccess();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [fileName, setFileName] = useState(labels.noFileSelected);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: t.safecheck.nav.users, href: "/dashboard/users" },
          { label: t.safecheck.nav.addUser },
        ]}
      />

      <div className="mb-4 flex justify-end">
        <Link
          href="/dashboard/users"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
        >
          <ArrowLeft size={14} />
          {labels.backToList}
        </Link>
      </div>

      <div className="theme-card p-6">
        <h1 className="mb-6 text-xl font-semibold text-foreground">{labels.formTitle}</h1>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField label={labels.fields.username} required>
            <div className="relative">
              <User size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder={labels.placeholders.username}
                className={`${inputClass} pl-9`}
              />
            </div>
          </FormField>

          <FormField label={labels.fields.email} required>
            <div className="relative">
              <Mail size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={labels.placeholders.email}
                className={`${inputClass} pl-9`}
              />
            </div>
          </FormField>

          <FormField label={labels.fields.role} hint={labels.roleHint} required>
            <div className="relative">
              <Shield size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <select
                value={role}
                onChange={(event) => setRole(event.target.value)}
                className={`${selectClass} pl-9`}
              >
                <option value="">{labels.placeholders.role}</option>
                <option value="hospital">{t.safecheck.usersPage.roles.hospital}</option>
                <option value="admin">{t.safecheck.usersPage.roles.admin}</option>
                <option value="auditor">{t.safecheck.usersPage.roles.auditor}</option>
                <option value="enterprise">{t.safecheck.usersPage.roles.enterprise}</option>
              </select>
            </div>
          </FormField>

          <FormField label={labels.fields.password} hint={labels.passwordHint} required>
            <div className="relative">
              <Lock size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={labels.placeholders.password}
                className={`${inputClass} pl-9 pr-9`}
              />
              <EyeOff size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
            </div>
          </FormField>
        </div>

        <div className="mt-3">
          <FormField label={labels.fields.profilePhoto}>
            <label className="flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 text-sm text-muted-foreground transition-colors hover:bg-card-muted">
              <Upload size={14} />
              <span>{labels.chooseFile}</span>
              <span className="truncate">{fileName}</span>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.gif"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  setFileName(file ? file.name : labels.noFileSelected);
                }}
              />
            </label>
            <p className="mt-1.5 text-xs text-muted">{labels.fileHint}</p>
          </FormField>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <Link
            href="/dashboard/users"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-card-muted"
          >
            {t.safecheck.cancel}
          </Link>
          <button
            type="button"
            onClick={() => saveSuccess("/dashboard/users", t.actions.saved)}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            <Check size={15} />
            {labels.submit}
          </button>
        </div>
      </div>
    </>
  );
}
