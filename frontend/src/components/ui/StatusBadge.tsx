import { Badge, type BadgeVariant } from './Badge';

export type StatusType = 'open' | 'investigating' | 'resolved' | 'warning' | 'critical' | 'disconnected';

export interface StatusBadgeProps {
  status: StatusType;
  label?: string;
  className?: string;
}

const STATUS_CONFIG: Record<StatusType, { variant: BadgeVariant; defaultLabel: string; dotClass: string }> = {
  open: { variant: 'error', defaultLabel: 'Open', dotClass: 'bg-error-red' },
  investigating: { variant: 'warning', defaultLabel: 'Investigating', dotClass: 'bg-warning-amber' },
  resolved: { variant: 'success', defaultLabel: 'Resolved', dotClass: 'bg-polar-night' },
  warning: { variant: 'warning', defaultLabel: 'Warning', dotClass: 'bg-warning-amber' },
  critical: { variant: 'error', defaultLabel: 'Critical', dotClass: 'bg-error-red' },
  disconnected: { variant: 'neutral', defaultLabel: 'Not Connected', dotClass: 'bg-muted-grey' },
};

export function StatusBadge({ status, label, className = '' }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <Badge variant={config.variant} className={className}>
      <span className={`h-1.5 w-1.5 rounded-full ${config.dotClass}`} aria-hidden="true" />
      <span>{label ?? config.defaultLabel}</span>
    </Badge>
  );
}
