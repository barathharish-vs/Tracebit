export type AvatarSize = 'sm' | 'md' | 'lg';

export interface AvatarProps {
  initials: string;
  name?: string;
  size?: AvatarSize;
  className?: string;
}

const SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: 'h-7 w-7 text-[11px]',
  md: 'h-8 w-8 text-xs',
  lg: 'h-11 w-11 text-sm',
};

export function Avatar({ initials, name, size = 'md', className = '' }: AvatarProps) {
  return (
    <span
      aria-label={name ?? initials}
      title={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-aurora-green/50 bg-polar-night font-semibold text-aurora-green select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      {initials}
    </span>
  );
}
