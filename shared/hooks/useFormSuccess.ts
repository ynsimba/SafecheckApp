"use client";

import { useRouter } from "next/navigation";
import { useToast } from "@/shared/providers/ToastProvider";

export function useFormSuccess() {
  const router = useRouter();
  const { showToast } = useToast();

  return (href: string, message: string) => {
    showToast(message);
    router.push(href);
  };
}
