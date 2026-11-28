import type { ReactNode } from 'react';
import { cn } from '@/src/lib/utils/format';

export interface BadgeProps {
  children: ReactNode;
  className?: string;
}

/**
 * Compact, sharp-cornered (0px radius) editorial status tag per DESIGN_56e69d47.md.
 */
export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block bg-[#FAF8F3] border border-[#E5DDD0] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#292725] rounded-none whitespace-nowrap',
        className
      )}
    >
      {children}
    </span>
  );
}
