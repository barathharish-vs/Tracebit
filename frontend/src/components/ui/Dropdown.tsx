import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface DropdownOption {
  value: string;
  label: string;
  description?: string;
  icon?: ReactNode;
}

export interface DropdownProps {
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  trigger?: ReactNode;
  align?: 'left' | 'right';
  className?: string;
}

export function Dropdown({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  ariaLabel,
  trigger,
  align = 'left',
  className = '',
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    if (open) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center justify-between gap-2 rounded-xl border border-border bg-white px-3 py-1.5 text-[13px] font-medium text-polar-night hover:bg-frost-white transition-all duration-150 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-green/70 cursor-pointer w-full"
      >
        {trigger ?? (
          <>
            <span className="flex items-center gap-2 truncate">
              {selected?.icon}
              <span className="truncate">{selected?.label ?? placeholder}</span>
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 shrink-0 text-muted-grey transition-transform duration-150 ${
                open ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </>
        )}
      </button>

      {open ? (
        <ul
          role="listbox"
          className={`absolute z-50 mt-1.5 min-w-[190px] rounded-xl border border-border bg-white py-1.5 shadow-xl ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li key={option.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 px-3.5 py-2 text-left text-[13px] transition-colors duration-100 cursor-pointer ${
                    isSelected
                      ? 'bg-polar-night text-aurora-green'
                      : 'text-polar-night hover:bg-frost-white'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    {option.icon}
                    <span className="flex flex-col min-w-0">
                      <span className="truncate font-medium">{option.label}</span>
                      {option.description ? (
                        <span
                          className={`truncate text-[11px] ${
                            isSelected ? 'text-frost-white/70' : 'text-muted-grey'
                          }`}
                        >
                          {option.description}
                        </span>
                      ) : null}
                    </span>
                  </span>
                  {isSelected ? <Check className="h-3.5 w-3.5 shrink-0 text-aurora-green" /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
