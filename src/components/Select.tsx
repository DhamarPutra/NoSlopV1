import type { ReactNode, SelectHTMLAttributes } from "react";
import { LuChevronDown } from "react-icons/lu";

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  id: string;
  label: string;
  children: ReactNode;
};

export default function Select({ id, label, children, className = "", ...rest }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] leading-[1.5] text-text">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          className={`h-12 w-full appearance-none rounded-md border border-input-border bg-surface pl-4 pr-11 text-[16px] leading-[1.55] text-text transition-colors duration-150 focus:outline-2 focus:outline-offset-2 focus:outline-accent ${className}`}
          {...rest}
        >
          {children}
        </select>
        <LuChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-text-muted"
        />
      </div>
    </div>
  );
}
