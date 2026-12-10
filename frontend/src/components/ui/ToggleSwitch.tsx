export interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  disabled = false,
}: ToggleSwitchProps) {
  return (
    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-green/70 disabled:opacity-50 cursor-pointer ${
          checked
            ? 'border-polar-night bg-polar-night'
            : 'border-border bg-surface-high'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full transition-transform duration-150 ${
            checked
              ? 'translate-x-4 bg-aurora-green'
              : 'translate-x-0.5 bg-white shadow-xs'
          }`}
        />
      </button>
      {label ? <span className="text-sm text-polar-night">{label}</span> : null}
    </label>
  );
}
