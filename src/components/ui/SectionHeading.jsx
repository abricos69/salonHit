import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, subtitle, center = true, onDark = false }) {
  return (
    <div className={cn("mb-10", center && "mx-auto max-w-2xl text-center")}>
      {eyebrow && (
        <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-display text-3xl font-bold sm:text-4xl",
          onDark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-3", onDark ? "text-sand/60" : "text-charcoal/60")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
