import type { InputHTMLAttributes, ReactNode } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
  errorId?: string;
  leading?: ReactNode;
};

/** PRD 5: 48px tall, 1px --input-border, white bg, 16px text. */
export default function Input({ id, label, error, errorId, leading, className = "", ...rest }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] leading-[1.5] text-text">
        {label}
      </label>
      <div className="relative">
        {leading}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`h-12 w-full rounded-md border bg-surface px-4 text-[16px] leading-[1.55] text-text transition-colors duration-150 focus:outline-2 focus:outline-offset-2 focus:outline-accent ${
            error ? "border-error" : "border-input-border"
          } ${leading ? "pl-11" : ""} ${className}`}
          {...rest}
        />
      </div>
      {error && (
        <p id={errorId} className="text-[14px] leading-[1.5] text-error">
          {error}
        </p>
      )}
    </div>
  );
}
