import { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { AppShell } from '../../components/layout';
import { Button, Card, Dropdown, Modal, ToggleSwitch, type DropdownOption } from '../../components/ui';

interface NotificationPrefsState {
  inApp: {
    criticalErrors: boolean;
    newInvestigations: boolean;
    assignments: boolean;
    comments: boolean;
    recipes: boolean;
    resolved: boolean;
  };
  email: {
    criticalErrors: boolean;
    dailySummary: boolean;
    weeklySummary: boolean;
    assignments: boolean;
    mentions: boolean;
  };
  delivery: 'immediate' | 'daily' | 'weekly';
}

const DEFAULT_PREFS: NotificationPrefsState = {
  inApp: {
    criticalErrors: true,
    newInvestigations: true,
    assignments: true,
    comments: true,
    recipes: true,
    resolved: false,
  },
  email: {
    criticalErrors: true,
    dailySummary: false,
    weeklySummary: true,
    assignments: true,
    mentions: true,
  },
  delivery: 'immediate',
};

const STORAGE_KEY = 'tracebit_notification_prefs_v1';

const DELIVERY_OPTIONS: DropdownOption[] = [
  { value: 'immediate', label: 'Immediate' },
  { value: 'daily', label: 'Daily digest' },
  { value: 'weekly', label: 'Weekly digest' },
];

function loadPrefs(): NotificationPrefsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...(JSON.parse(raw) as Partial<NotificationPrefsState>) };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function NotificationPreferencesPage() {
  const [prefs, setPrefs] = useState<NotificationPrefsState>(loadPrefs);
  const [saved, setSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    setPrefs(DEFAULT_PREFS);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PREFS));
    } catch {
      // Ignore storage errors
    }
    setConfirmReset(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <AppShell breadcrumbs={[{ label: 'Settings', to: '/settings/project' }, { label: 'Notification Preferences' }]}>
      <div className="space-y-6 max-w-3xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-3xl tracking-tight text-polar-night">Notification Preferences</h1>
            <p className="mt-1 text-sm text-muted-grey">
              Configure how and when you receive alerts (persisted locally in your browser).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={() => setConfirmReset(true)}
            >
              Reset
            </Button>
            <Button variant="primary" size="sm" onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        </div>

        {saved ? (
          <div className="flex items-center gap-2 rounded-md border border-aurora-green/30 bg-aurora-green/10 px-4 py-2.5 text-xs text-aurora-green">
            <CheckCircle2 className="h-4 w-4" />
            <span>Notification preferences saved locally.</span>
          </div>
        ) : null}

        <Card className="space-y-4">
          <h2 className="font-display text-base text-polar-night">In-app Notifications</h2>
          <div className="space-y-3">
            {(
              [
                ['criticalErrors', 'Critical errors'],
                ['newInvestigations', 'New investigations'],
                ['assignments', 'Investigation assignments'],
                ['comments', 'Investigation comments'],
                ['recipes', 'Reproduction recipes'],
                ['resolved', 'Resolved investigations'],
              ] as const
            ).map(([key, label]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm text-polar-night">{label}</span>
                <ToggleSwitch
                  checked={prefs.inApp[key]}
                  onChange={(val) =>
                    setPrefs((prev) => ({
                      ...prev,
                      inApp: { ...prev.inApp, [key]: val },
                    }))
                  }
                />
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-display text-base text-polar-night">Email Notifications (Demo)</h2>
          <div className="space-y-3">
            {(
              [
                ['criticalErrors', 'Critical errors'],
                ['dailySummary', 'Daily summary'],
                ['weeklySummary', 'Weekly summary'],
                ['assignments', 'Investigation assignments'],
                ['mentions', 'Mentions and comments'],
              ] as const
            ).map(([key, label]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm text-polar-night">{label}</span>
                <ToggleSwitch
                  checked={prefs.email[key]}
                  onChange={(val) =>
                    setPrefs((prev) => ({
                      ...prev,
                      email: { ...prev.email, [key]: val },
                    }))
                  }
                />
              </div>
            ))}
          </div>
        </Card>

        <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-base text-polar-night">Notification Delivery</h2>
            <p className="text-xs text-muted-grey">Choose your preferred digest cadence.</p>
          </div>
          <Dropdown
            ariaLabel="Notification delivery cadence"
            options={DELIVERY_OPTIONS}
            value={prefs.delivery}
            onChange={(val) =>
              setPrefs((prev) => ({
                ...prev,
                delivery: val as NotificationPrefsState['delivery'],
              }))
            }
          />
        </Card>
      </div>

      <Modal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Reset Notification Preferences"
        description="Restore all notification toggles and delivery settings to their defaults?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmReset(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleReset}>
              Reset to Default
            </Button>
          </>
        }
      >
        <p className="text-xs text-muted-grey">This updates your local browser preferences.</p>
      </Modal>
    </AppShell>
  );
}
