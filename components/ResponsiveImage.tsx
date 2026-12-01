import { cx } from "@/lib/cx";

type ResponsiveImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  loading?: "eager" | "lazy";
  className?: string;
};

export function ResponsiveImage({
  src,
  alt,
  width = 1600,
  height = 1067,
  loading = "lazy",
  className,
}: ResponsiveImageProps) {
  const isPriority = loading === "eager";

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={isPriority ? "high" : undefined}
      className={cx("h-auto w-full object-cover", className)}
    />
  );
}
