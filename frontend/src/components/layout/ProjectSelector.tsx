import { useState } from 'react';
import { ChevronsUpDown } from 'lucide-react';
import { Dropdown, type DropdownOption } from '../ui';

const PROJECT_OPTIONS: DropdownOption[] = [
  { value: 'campus-portal', label: 'Campus Booking Portal', description: 'Demo project' },
  { value: 'no-project', label: 'Connect new project', description: 'Start onboarding' },
];

export function ProjectSelector() {
  const [project, setProject] = useState('campus-portal');
  const selected = PROJECT_OPTIONS.find((p) => p.value === project);

  return (
    <Dropdown
      ariaLabel="Select project"
      options={PROJECT_OPTIONS}
      value={project}
      onChange={setProject}
      className="w-full"
      trigger={
        <div className="flex w-full items-center justify-between gap-2 py-0.5 text-left">
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-grey">
              Project
            </span>
            <span className="truncate text-[13px] font-semibold text-polar-night">
              {selected?.label}
            </span>
          </div>
          <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-grey" aria-hidden="true" />
        </div>
      }
    />
  );
}
