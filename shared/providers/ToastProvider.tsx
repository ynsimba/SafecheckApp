"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { cn } from "@/shared/lib/cn";

type ToastContextValue = {
  showToast: (message: string) => void;
};

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);

  const showToast = useCallback((nextMessage: string) => {
    setMessage(nextMessage);
    window.setTimeout(() => setMessage(null), 3200);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {message && (
        <div
          role="status"
          className={cn(
            "fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-2xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground shadow-[var(--shadow)]",
          )}
        >
          {message}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
