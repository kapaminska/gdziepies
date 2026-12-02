import { cn } from '@/lib/utils';

interface PawIconProps {
  className?: string;
  filled?: boolean;
}

export function PawIcon({ className, filled = true }: PawIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={filled ? undefined : 1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('h-6 w-6 shrink-0', className)}
      aria-hidden="true"
    >
      <ellipse cx="7" cy="7" rx="2" ry="3" transform="rotate(-25 7 7)" />
      <ellipse cx="17" cy="7" rx="2" ry="3" transform="rotate(25 17 7)" />
      <ellipse cx="3.5" cy="12" rx="1.5" ry="2.4" transform="rotate(-25 3.5 12)" />
      <ellipse cx="20.5" cy="12" rx="1.5" ry="2.4" transform="rotate(25 20.5 12)" />
      <path d="M6 19c0-3 4-7 6-7s6 4 6 7c0 4-4 1-6 1s-6 3-6-1Z" />
    </svg>
  );
}