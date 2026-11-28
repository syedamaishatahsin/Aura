import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  linkLabel?: string;
  linkHref?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  linkLabel,
  linkHref,
  align = 'left',
}: SectionHeadingProps) {
  if (align === 'center') {
    return (
      <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
        <p className="eyebrow text-[#8A6D3B] mb-3">{eyebrow}</p>
        <h2 className="font-display text-3xl md:text-5xl text-[#292725] leading-[1.12] text-balance">
          {title}
        </h2>
        {linkLabel && linkHref && (
          <div className="mt-5">
            <Link
              to={linkHref}
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#292725] border-b border-[#C6A56B] pb-1 hover:text-[#8A6D3B] transition-colors"
            >
              <span>{linkLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14 pb-5 border-b border-[#E5DDD0]">
      <div>
        <p className="eyebrow text-[#8A6D3B] mb-2.5">{eyebrow}</p>
        <h2 className="font-display text-3xl md:text-[42px] text-[#292725] leading-[1.12] text-balance">
          {title}
        </h2>
      </div>
      {linkLabel && linkHref && (
        <Link
          to={linkHref}
          className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#292725] border-b border-[#C6A56B] pb-1 hover:text-[#8A6D3B] transition-colors whitespace-nowrap shrink-0 self-start sm:self-end"
        >
          <span>{linkLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
