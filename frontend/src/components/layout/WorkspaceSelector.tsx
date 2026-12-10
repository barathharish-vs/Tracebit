import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { Dropdown, type DropdownOption } from '../ui';

const WORKSPACE_OPTIONS: DropdownOption[] = [
  { value: 'acme-eng', label: 'Acme Engineering', description: 'Default workspace' },
  { value: 'personal', label: 'Personal Sandbox', description: 'Local testing' },
];

export function WorkspaceSelector() {
  const [workspace, setWorkspace] = useState('acme-eng');

  return (
    <div className="w-full">
      <Dropdown
        ariaLabel="Select workspace"
        options={WORKSPACE_OPTIONS}
        value={workspace}
        onChange={setWorkspace}
        className="w-full"
        trigger={
          <div className="flex w-full items-center justify-between gap-2 text-left">
            <div className="flex items-center gap-2 min-w-0">
              <Building2 className="h-3.5 w-3.5 shrink-0 text-polar-night" aria-hidden="true" />
              <span className="truncate text-xs font-semibold text-polar-night">
                {WORKSPACE_OPTIONS.find((w) => w.value === workspace)?.label}
              </span>
            </div>
          </div>
        }
      />
    </div>
  );
}
