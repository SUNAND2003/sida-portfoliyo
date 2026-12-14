import type { ReactNode } from "react";
import { ScrollReveal } from "./ScrollReveal";

interface SectionHeadingProps {
  kicker: string;
  title: ReactNode;
  /** Right-hand side of the heading row — filters, a link, a count… */
  action?: ReactNode;
  align?: "left" | "center";
  delay?: number;
}

export function SectionHeading({
  kicker,
  title,
  action,
  align = "left",
  delay = 0,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <ScrollReveal delay={delay} className={centered ? "text-center" : ""}>
      <div className={`flex items-center gap-4 ${centered ? "justify-center" : ""}`}>
        <span className="shrink-0 text-xs font-medium uppercase tracking-[0.35em] text-gold">
          {kicker}
        </span>
        <span
          aria-hidden
          className={
            centered
              ? "h-px w-16 bg-gradient-to-r from-gold/60 to-transparent"
              : "h-px flex-1 bg-gradient-to-r from-gold/50 via-gold/20 to-transparent"
          }
        />
      </div>

      {centered ? (
        <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] sm:text-5xl md:text-6xl">
          {title}
        </h2>
      ) : (
        <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <h2 className="font-display text-4xl uppercase leading-[0.95] sm:text-5xl md:text-6xl lg:text-7xl">
            {title}
          </h2>
          {action && <div className="w-full lg:w-auto">{action}</div>}
        </div>
      )}
    </ScrollReveal>
  );
}
