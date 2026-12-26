import type { ReactNode } from "react";

/** PRD 3: max-width 1120px, side padding 20px mobile / 40px desktop (lg). */
export default function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1120px] px-5 lg:px-10 ${className}`}>{children}</div>;
}
