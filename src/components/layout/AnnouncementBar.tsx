import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import type { AnnouncementMessage } from '@/src/types/commerce';
import { useStore } from '@/src/store/useStore';

export interface AnnouncementBarProps {
  messages: AnnouncementMessage[];
}

export function AnnouncementBar({ messages }: AnnouncementBarProps) {
  const dismissed = useStore((s) => s.announcementDismissed);
  const dismiss = useStore((s) => s.dismissAnnouncement);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (messages.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [messages.length]);

  if (dismissed || messages.length === 0) return null;

  const active = messages[index];

  return (
    <div
      role="region"
      aria-label="Atelier announcements"
      className="bg-[#F0EAE0] border-b border-[#E5DDD0] h-9 px-4 md:px-8 flex items-center justify-center relative"
    >
      <p className="text-[11px] md:text-[12px] tracking-[0.06em] text-[#292725] truncate pr-8">
        <span>{active.text}</span>
        {active.linkLabel && active.linkHref && (
          <>
            <span className="mx-2 text-[#8A6D3B]" aria-hidden="true">·</span>
            <Link
              to={active.linkHref}
              className="underline underline-offset-4 decoration-[#C6A56B] hover:text-[#8A6D3B] transition-colors"
            >
              {active.linkLabel}
            </Link>
          </>
        )}
      </p>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="absolute right-3 md:right-6 p-1.5 text-[#68625B] hover:text-[#292725] cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
