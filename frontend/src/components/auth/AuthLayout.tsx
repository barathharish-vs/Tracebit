import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface AuthLayoutProps {
  children: ReactNode;
}

function TracebitLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect width="28" height="28" rx="7" fill="#0B1426" />
      <path d="M8 9H20M14 9V20M10 15H18" stroke="#3DF5A6" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="18" cy="15" r="2" fill="#3DF5A6" />
    </svg>
  );
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-frost-white aurora-ambient text-polar-night">
      {/* Left Editorial & Polar Night Showcase */}
      <aside className="hidden lg:flex flex-col justify-between p-10 xl:p-14">
        <Link to="/overview" className="flex items-center gap-2.5 w-fit">
          <TracebitLogo />
          <span className="font-display text-xl tracking-tight text-polar-night">Tracebit</span>
        </Link>

        <div className="flex flex-col gap-8 max-w-lg">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-aurora-green/50 bg-aurora-green/20 px-3 py-1 font-mono text-[11px] font-semibold text-polar-night">
              <span className="h-1.5 w-1.5 rounded-full bg-polar-night" />
              BROWSER DEBUGGING PLATFORM
            </span>
            <h2 className="font-display text-5xl leading-[1.05] tracking-tight text-polar-night">
              Every bug leaves a trace.
            </h2>
            <p className="text-base leading-relaxed text-muted-grey">
              Connect user interactions, failed network requests, and browser exceptions into one chronological investigation workspace.
            </p>
          </div>

          {/* Deep Polar Night Technical Preview Card */}
          <div className="rounded-2xl bg-polar-night border border-slate-blue p-6 shadow-2xl space-y-4 text-frost-white">
            <div className="flex items-center justify-between border-b border-slate-blue pb-3">
              <span className="font-mono text-xs text-aurora-green tabular-nums">INV-0001</span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                Session Evidence
              </span>
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[#94A3B8] tabular-nums">10:42:08</span>
                <span className="h-2 w-2 rounded-full bg-aurora-green shrink-0" />
                <span className="text-frost-white">Date selected in booking calendar</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[#94A3B8] tabular-nums">10:42:12</span>
                <span className="h-2 w-2 rounded-full bg-aurora-green shrink-0" />
                <span className="text-frost-white">Clicked &quot;Book Now&quot;</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[#94A3B8] tabular-nums">10:42:13</span>
                <span className="h-2 w-2 rounded-full bg-[#FFCA70] shrink-0" />
                <span className="font-mono text-[#FFCA70]">POST /api/v1/bookings 500</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[#94A3B8] tabular-nums">10:42:13</span>
                <span className="h-2 w-2 rounded-full bg-[#FF647C] shrink-0" />
                <span className="font-mono text-[#FF647C] truncate">
                  TypeError: Cannot read properties of undefined
                </span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-muted-grey">
          Illustrative telemetry preview · Chrome 131 · Campus Booking Portal
        </p>
      </aside>

      {/* Right Auth Form Area */}
      <main className="flex flex-col justify-center items-center p-6 sm:p-8 lg:p-12 animate-page-enter">
        <div className="w-full max-w-md space-y-6">
          <Link to="/overview" className="flex lg:hidden items-center gap-2 w-fit">
            <TracebitLogo />
            <span className="font-display text-lg text-polar-night">Tracebit</span>
          </Link>
          {children}
        </div>
      </main>
    </div>
  );
}
