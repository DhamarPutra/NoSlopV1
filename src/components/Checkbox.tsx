import type { InputHTMLAttributes, ReactNode } from "react";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  id: string;
  error?: string;
  errorId?: string;
  children: ReactNode;
};

/** PRD 5: 18px box, click target min 44px, radius 2px. */
export default function Checkbox({ id, error, errorId, children, ...rest }: Props) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-3 text-[14px] leading-[1.5] text-text">
        <input
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`size-[18px] shrink-0 cursor-pointer rounded-sm border accent-accent transition-colors duration-150 focus:outline-2 focus:outline-offset-2 focus:outline-accent ${
            error ? "border-error" : "border-input-border"
          }`}
          {...rest}
        />
        <span>{children}</span>
      </label>
      {error && (
        <p id={errorId} className="text-[14px] leading-[1.5] text-error">
          {error}
        </p>
      )}
    </div>
  );
}
