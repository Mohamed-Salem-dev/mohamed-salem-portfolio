import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  heading: string;
  intro?: string;
  className?: string;
}

export function SectionHeading({
  label,
  heading,
  intro,
  className,
}: SectionHeadingProps) {
  const isRtl = useLocale() === "ar";

  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="editorial-label flex items-center gap-3">
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
        {label}
      </p>
      <h2
        className={cn(
          "mt-6 text-[clamp(2rem,4.4vw,3.6rem)] font-medium text-fg",
          isRtl ? "display-title-ar" : "display-title",
        )}
      >
        {heading}
      </h2>
      {intro ? (
        <p className="mt-6 max-w-2xl text-base leading-[1.8] text-muted sm:text-lg">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
