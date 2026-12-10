import type { ReactNode } from 'react';

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className = '',
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-white/70 px-6 py-12 text-center ${className}`}
    >
      {icon ? (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-polar-night text-aurora-green shadow-xs">
          {icon}
        </div>
      ) : null}
      <h3 className="font-display text-lg text-polar-night">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-muted-grey">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
