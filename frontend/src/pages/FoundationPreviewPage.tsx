import { Bug, Terminal } from 'lucide-react';

interface ColorToken {
  name: string;
  hex: string;
  variable: string;
  swatchClass: string;
}

const COLOR_TOKENS: ColorToken[] = [
  { name: 'Polar Night', hex: '#0B1426', variable: '--color-polar-night', swatchClass: 'bg-polar-night' },
  { name: 'Frost White', hex: '#EEF2F6', variable: '--color-frost-white', swatchClass: 'bg-frost-white' },
  { name: 'Aurora Green', hex: '#3DF5A6', variable: '--color-aurora-green', swatchClass: 'bg-aurora-green' },
  { name: 'Slate Blue', hex: '#192841', variable: '--color-slate-blue', swatchClass: 'bg-slate-blue' },
  { name: 'Muted Grey', hex: '#94A3B8', variable: '--color-muted-grey', swatchClass: 'bg-muted-grey' },
  { name: 'Error Red', hex: '#FF647C', variable: '--color-error-red', swatchClass: 'bg-error-red' },
  { name: 'Warning Amber', hex: '#FFCA70', variable: '--color-warning-amber', swatchClass: 'bg-warning-amber' },
  { name: 'Border', hex: '#263650', variable: '--color-border', swatchClass: 'bg-border' },
];

export function FoundationPreviewPage() {
  return (
    <div className="min-h-screen bg-polar-night text-polar-night px-6 py-12">
      <div className="mx-auto max-w-4xl space-y-12">
        {/* Header / Brand */}
        <header className="flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-aurora-green/10 border border-aurora-green/30 text-aurora-green">
              <Bug className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl tracking-tight text-polar-night">
                Tracebit
              </h1>
              <p className="text-sm text-muted-grey">
                Browser Debugging &amp; Investigation Platform — Phase 1 Foundation
              </p>
            </div>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-slate-blue px-3 py-1 font-mono text-xs text-aurora-green">
            <Terminal className="h-3.5 w-3.5" />
            v0.1.0-foundation
          </span>
        </header>

        {/* Color Palette */}
        <section className="space-y-4">
          <h2 className="font-display text-xl text-polar-night">Color Palette</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {COLOR_TOKENS.map((token) => (
              <div
                key={token.name}
                className="rounded-lg border border-border bg-surface-low p-3 space-y-2.5"
              >
                <div
                  className={`h-14 w-full rounded-md border border-border ${token.swatchClass}`}
                />
                <div>
                  <p className="text-sm font-medium text-polar-night">{token.name}</p>
                  <p className="font-mono text-xs text-muted-grey">{token.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section className="space-y-4">
          <h2 className="font-display text-xl text-polar-night">Typography</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-surface-low p-5 space-y-2">
              <span className="font-mono text-xs uppercase tracking-wider text-aurora-green">
                Display — Alata
              </span>
              <p className="font-display text-2xl text-polar-night">
                Investigate faster.
              </p>
              <p className="text-xs text-muted-grey">
                Used for page titles, section headers, and display metrics.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-surface-low p-5 space-y-2">
              <span className="font-mono text-xs uppercase tracking-wider text-aurora-green">
                UI — Instrument Sans
              </span>
              <p className="font-sans text-base text-polar-night">
                Clean, legible interface copy for tables, forms, and navigation.
              </p>
              <p className="text-xs text-muted-grey">
                Used for body text, labels, and interactive controls.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-surface-low p-5 space-y-2">
              <span className="font-mono text-xs uppercase tracking-wider text-aurora-green">
                Code — Red Hat Mono
              </span>
              <p className="font-mono text-sm text-polar-night">
                SES-84920 · 500 Internal Error
              </p>
              <p className="text-xs text-muted-grey">
                Used for IDs, timestamps, stack traces, and SDK snippets.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
