import { Activity, CheckCircle2 } from 'lucide-react';
import { Button, StatusBadge } from '../ui';

export interface ConnectionStatusProps {
  connected: boolean;
  onTestConnection: () => void;
}

export function ConnectionStatus({ connected, onTestConnection }: ConnectionStatusProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-frost-white/80 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-polar-night">SDK Connection Status</span>
          <StatusBadge
            status={connected ? 'resolved' : 'disconnected'}
            label={connected ? 'Simulated Ready' : 'Not Connected'}
          />
        </div>
        <p className="text-xs text-muted-grey">
          {connected ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-polar-night">
              <CheckCircle2 className="h-3.5 w-3.5 text-polar-night" />
              Frontend demonstration check passed (no live server contacted).
            </span>
          ) : (
            'Run a simulated connection check to preview the onboarding flow.'
          )}
        </p>
      </div>

      <Button
        variant="secondary"
        size="sm"
        leftIcon={<Activity className="h-3.5 w-3.5" />}
        onClick={onTestConnection}
      >
        Test Connection
      </Button>
    </div>
  );
}
