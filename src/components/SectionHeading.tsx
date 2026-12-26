import type { ReactNode } from "react";

/** PRD 5: H2 uppercase, weight 400, 30px mobile / 40px desktop, line-height 1.1. */
export default function SectionHeading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="font-heading font-normal uppercase text-[30px] leading-[1.1] lg:text-[40px] text-text text-balance"
    >
      {children}
    </h2>
  );
}
