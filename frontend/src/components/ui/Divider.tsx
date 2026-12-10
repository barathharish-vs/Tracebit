export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export function Divider({ orientation = 'horizontal', className = '' }: DividerProps) {
  return orientation === 'horizontal' ? (
    <hr className={`border-0 border-t border-border ${className}`} />
  ) : (
    <span className={`inline-block h-5 w-px bg-border ${className}`} aria-hidden="true" />
  );
}
