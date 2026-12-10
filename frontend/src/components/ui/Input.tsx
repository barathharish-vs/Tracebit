import type { InputHTMLAttributes, ReactNode } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftElement?: ReactNode;
  rightElement?: ReactNode;
}

export function Input({
  label,
  error,
  hint,
  leftElement,
  rightElement,
  id,
  className = '',
  ...props
}: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label htmlFor={inputId} className="text-[13px] font-semibold text-polar-night">
          {label}
        </label>
      ) : null}
      <div className="relative flex items-center">
        {leftElement ? (
          <span className="pointer-events-none absolute left-3 text-muted-grey">
            {leftElement}
          </span>
        ) : null}
        <input
          id={inputId}
          className={`h-10 w-full rounded-xl border bg-white text-sm text-polar-night placeholder:text-muted-grey transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-aurora-green/60 ${
            error ? 'border-error-red' : 'border-border focus:border-polar-night'
          } ${leftElement ? 'pl-9' : 'px-3.5'} ${rightElement ? 'pr-9' : 'px-3.5'} ${className}`}
          {...props}
        />
        {rightElement ? (
          <span className="absolute right-3 text-muted-grey">{rightElement}</span>
        ) : null}
      </div>
      {error ? (
        <p className="text-xs font-medium text-error-red">{error}</p>
      ) : hint ? (
        <p className="text-xs text-muted-grey">{hint}</p>
      ) : null}
    </div>
  );
}
