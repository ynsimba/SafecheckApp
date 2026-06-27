import { Link } from "react-router-dom";
import { BrandImage } from "@/shared/ui/BrandImage";

type WelcomeBannerProps = {
  title: string;
  subtitle: string;
  emoji?: string;
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function WelcomeBanner({
  title,
  subtitle,
  emoji = "👋",
  href = "/dashboard/statistics",
  imageSrc,
  imageAlt = "",
}: WelcomeBannerProps) {
  return (
    <Link
      to={href}
      className="theme-card mb-4 flex flex-col gap-4 p-4 transition-all hover:border-accent/40 hover:shadow-[var(--shadow)] sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:p-6"
    >
      <div>
        <h1 className="text-xl font-bold text-primary">
          {title}
          {emoji ? ` ${emoji}` : ""}
        </h1>
        <p className="mt-1 text-sm text-muted">{subtitle}</p>
      </div>
      {imageSrc ? (
        <div className="relative hidden h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-card md:block">
          <BrandImage
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-contain object-center p-2"
          />
        </div>
      ) : (
        <div className="hidden h-24 w-40 items-center justify-center rounded-xl bg-primary-soft text-5xl md:flex">
          📊
        </div>
      )}
    </Link>
  );
}
