import type { HTMLAttributes, ReactNode } from 'react';

export type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'error';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-frost-white text-polar-night border-border',
  primary: 'bg-aurora-green/20 text-polar-night border-aurora-green/50',
  success: 'bg-aurora-green/20 text-polar-night border-aurora-green/50',
  warning: 'bg-warning-amber/15 text-warning-amber border-warning-amber/30',
  error: 'bg-error-red/10 text-error-red border-error-red/25',
};

export function Badge({
  variant = 'neutral',
  children,
  className = '',
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
