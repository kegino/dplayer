import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-3xl text-left"}>
      {eyebrow && (
        <div
          className={
            center
              ? "inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#60A5FA]"
              : "flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#60A5FA]"
          }
        >
          <span className="h-3 w-1 bg-[#1D4ED8]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F1F5F9] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-base leading-relaxed text-[#94A3B8] sm:text-lg">{description}</p>
      )}
    </div>
  );
}
