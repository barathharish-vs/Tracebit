import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { OnboardingStepper } from './OnboardingStepper';

export interface OnboardingLayoutProps {
  currentStep: 1 | 2 | 3;
  children: ReactNode;
}

function TracebitLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect width="28" height="28" rx="7" fill="#0B1426" />
      <path d="M8 9H20M14 9V20M10 15H18" stroke="#3DF5A6" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="18" cy="15" r="2" fill="#3DF5A6" />
    </svg>
  );
}

export function OnboardingLayout({ currentStep, children }: OnboardingLayoutProps) {
  return (
    <div className="min-h-screen bg-frost-white aurora-ambient text-polar-night flex flex-col">
      <header className="border-b border-border bg-white/85 backdrop-blur-md px-6 py-4">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/overview" className="flex items-center gap-2 w-fit">
            <TracebitLogo />
            <span className="font-display text-lg text-polar-night">Tracebit</span>
          </Link>
          <OnboardingStepper currentStep={currentStep} />
        </div>
      </header>

      <main className="flex-1 px-4 py-8 sm:px-6 sm:py-12 animate-page-enter">
        <div className="mx-auto w-full max-w-2xl">{children}</div>
      </main>
    </div>
  );
}
