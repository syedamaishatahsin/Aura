import { useStore } from '@/src/store/useStore';
import { Button } from '@/src/components/ui/Button';

/**
 * Cookie-consent gate for GA4 & Meta Pixel analytics.
 * Analytics scripts initialize only when cookieConsent === 'accepted'.
 */
export function CookieConsent() {
  const cookieConsent = useStore((s) => s.cookieConsent);
  const setCookieConsent = useStore((s) => s.setCookieConsent);

  if (cookieConsent !== null) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:max-w-lg z-40 bg-[#FAF8F3] border border-[#292725] p-5"
    >
      <p className="eyebrow text-[#8A6D3B] mb-1.5">Privacy & Cookies</p>
      <p className="text-[13px] text-[#292725] leading-relaxed mb-4">
        We use essential cookies to preserve your shopping bag and wishlist, plus optional
        analytics cookies (GA4 & Meta Pixel) to refine your atelier experience.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" variant="primary" onClick={() => setCookieConsent('accepted')}>
          Accept Analytics
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setCookieConsent('declined')}>
          Essential Only
        </Button>
      </div>
    </aside>
  );
}
