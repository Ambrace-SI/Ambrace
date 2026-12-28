import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";

const SIZE = {
  large: "text-[clamp(2.125rem,4.4vw,3.75rem)] leading-[1.06]",
  small: "text-[clamp(1.875rem,3.4vw,2.875rem)] leading-[1.1]",
};

/**
 * A section's heading: the line that carries the section, with an optional
 * small mono label above it ("Why we exist").
 */
export function SectionHeading({
  label,
  id,
  size = "large",
  children,
  className,
}: {
  label?: string;
  id?: string;
  size?: keyof typeof SIZE;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      {label && (
        <p className="mb-5 font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
          {label}
        </p>
      )}
      <h2
        id={id}
        className={`max-w-4xl scroll-mt-28 font-medium tracking-[-0.04em] text-balance ${SIZE[size]}`}
      >
        {children}
      </h2>
    </Reveal>
  );
}
