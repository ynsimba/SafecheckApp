import { cn } from "@/shared/lib/cn";

type BrandImageProps = {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  fill?: boolean;
};

/** Image locale sans passage par l'optimiseur Next.js (évite cache / mauvais rendu). */
export function BrandImage({
  src,
  alt,
  className,
  width,
  height,
  fill,
}: BrandImageProps) {
  if (fill) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} className={cn("h-full w-full", className)} />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
}
