import { AppImage as Image } from "@/shared/ui/AppImage";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/shared/lib/cn";

type SafecheckLogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  /** Logo clair sur fond marine (sidebar, panneau login) */
  variant?: "default" | "onDark";
};

const sizeClasses = {
  sm: "h-12",
  md: "h-16",
  lg: "h-20",
} as const;

export function SafecheckLogo({
  className,
  size = "md",
  variant = "default",
}: SafecheckLogoProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const imageClass = cn("w-auto", sizeClasses[size]);
  const logoSrc =
    variant === "onDark" || (mounted && resolvedTheme === "dark")
      ? "/logo-2.png"
      : "/logo-1.png";

  return (
    <div className={cn("flex items-center", className)}>
      <Image
        src={logoSrc}
        alt="Safecheck RDC"
        width={280}
        height={74}
        className={imageClass}
        priority
      />
    </div>
  );
}
