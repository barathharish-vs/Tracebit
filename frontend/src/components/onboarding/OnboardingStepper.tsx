import { Check } from 'lucide-react';

export interface OnboardingStepperProps {
  currentStep: 1 | 2 | 3;
}

const STEPS = [
  { step: 1, label: 'Create Workspace' },
  { step: 2, label: 'Create Project' },
  { step: 3, label: 'Connect SDK' },
] as const;

export function OnboardingStepper({ currentStep }: OnboardingStepperProps) {
  return (
    <nav aria-label="Onboarding progress" className="flex items-center justify-center gap-2 sm:gap-4">
      {STEPS.map((item, idx) => {
        const isDone = item.step < currentStep;
        const isCurrent = item.step === currentStep;
        return (
          <div key={item.step} className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full border text-xs font-mono transition-colors ${
                  isDone
                    ? 'border-polar-night bg-polar-night text-aurora-green font-semibold'
                    : isCurrent
                      ? 'border-polar-night bg-aurora-green text-polar-night font-semibold'
                      : 'border-border bg-white text-muted-grey'
                }`}
              >
                {isDone ? <Check className="h-3.5 w-3.5" /> : item.step}
              </span>
              <span
                className={`text-xs sm:text-[13px] font-medium ${
                  isCurrent ? 'text-polar-night font-semibold' : isDone ? 'text-polar-night' : 'text-muted-grey'
                }`}
              >
                {item.label}
              </span>
            </div>
            {idx < STEPS.length - 1 ? (
              <span className="h-px w-6 sm:w-10 bg-border" aria-hidden="true" />
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
