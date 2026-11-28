import { X } from 'lucide-react';
import { useStore } from '@/src/store/useStore';

export function Toast() {
  const toast = useStore((s) => s.toast);
  const dismissToast = useStore((s) => s.dismissToast);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-4 bg-[#292725] text-[#FAF8F3] px-5 py-3.5 border border-[#8A6D3B]/40 max-w-sm"
    >
      <span className="text-[13px] leading-snug">{toast.message}</span>
      {toast.actionLabel && toast.onAction && (
        <button
          type="button"
          onClick={() => {
            toast.onAction?.();
            dismissToast();
          }}
          className="text-[11px] uppercase tracking-[0.14em] text-[#DFC79B] underline underline-offset-4 whitespace-nowrap cursor-pointer"
        >
          {toast.actionLabel}
        </button>
      )}
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="text-[#FAF8F3]/70 hover:text-[#FAF8F3] cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
