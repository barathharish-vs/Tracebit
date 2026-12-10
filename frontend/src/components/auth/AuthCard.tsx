import type { ReactNode } from 'react';

export interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-white p-7 sm:p-8 shadow-[0_8px_30px_-12px_rgba(11,20,38,0.12)] space-y-6">
      <div className="space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl tracking-tight text-polar-night">{title}</h1>
        {subtitle ? <p className="text-sm text-muted-grey">{subtitle}</p> : null}
      </div>
      {children}
      {footer ? (
        <div className="border-t border-border pt-4 text-center text-sm text-muted-grey">
          {footer}
        </div>
      ) : null}
    </div>
  );
}
