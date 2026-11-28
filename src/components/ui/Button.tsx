import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils/format';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'text';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  children: ReactNode;
}

const variantClasses = {
  primary:
    'bg-[#292725] text-[#FAF8F3] border border-[#292725] hover:bg-[#8A6D3B] hover:border-[#8A6D3B] disabled:opacity-50 disabled:pointer-events-none',
  secondary:
    'bg-transparent text-[#292725] border border-[#292725] hover:bg-[#F0EAE0] disabled:opacity-50 disabled:pointer-events-none',
  text: 'bg-transparent text-[#292725] border-b border-[#C6A56B] pb-1 hover:border-b-[1.5px] hover:text-[#8A6D3B] px-0 py-0',
};

const sizeClasses = {
  sm: 'px-4 py-2 text-[11px] tracking-[0.14em]',
  md: 'px-6 py-3 text-[11px] tracking-[0.16em]',
  lg: 'px-8 py-4 text-[12px] tracking-[0.18em]',
};

/**
 * Sharp-cornered (0px radius) luxury editorial button primitive.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  href,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const base = cn(
    'inline-flex items-center justify-center gap-2 uppercase font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 rounded-none cursor-pointer',
    variantClasses[variant],
    variant !== 'text' && sizeClasses[size],
    className
  );

  if (href) {
    return (
      <Link to={href} className={base}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={base} {...rest}>
      {children}
    </button>
  );
}
