import { Link } from 'react-router-dom';
import { CURRENCIES } from '@/src/lib/utils/format';
import { useStore } from '@/src/store/useStore';
import type { CurrencyCode } from '@/src/types/commerce';

export function Footer() {
  const currency = useStore((s) => s.currency);
  const setCurrency = useStore((s) => s.setCurrency);
  const setRingGuideOpen = useStore((s) => s.setRingGuideOpen);

  return (
    <footer className="bg-[#FAF8F3] border-t border-[#E5DDD0] text-[#292725]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="font-display text-3xl tracking-[0.14em] text-[#292725] inline-block">
              ORLÉA
            </Link>
            <p className="text-[14px] text-[#68625B] leading-relaxed max-w-xs">
              Elegance in Every Detail. Fine everyday jewellery crafted in 18k gold vermeil,
              recycled 925 sterling silver, and solid 14k gold.
            </p>
            <div className="flex items-center gap-5 pt-2 text-[12px] uppercase tracking-[0.14em] text-[#292725]">
              <a
                href="#gallery"
                className="border-b border-[#C6A56B] pb-0.5 hover:text-[#8A6D3B] transition-colors"
              >
                Instagram
              </a>
              <Link
                to="/our-story"
                className="border-b border-[#C6A56B] pb-0.5 hover:text-[#8A6D3B] transition-colors"
              >
                Journal
              </Link>
            </div>
          </div>

          {/* Shop Column */}
          <div className="md:col-span-2">
            <h3 className="eyebrow text-[#8A6D3B] mb-4">Shop</h3>
            <ul className="space-y-2.5 text-[14px] text-[#292725]">
              <li><Link to="/collections/new-in" className="hover:text-[#8A6D3B]">New In</Link></li>
              <li><Link to="/collections/earrings" className="hover:text-[#8A6D3B]">Earrings</Link></li>
              <li><Link to="/collections/necklaces" className="hover:text-[#8A6D3B]">Necklaces</Link></li>
              <li><Link to="/collections/rings" className="hover:text-[#8A6D3B]">Rings</Link></li>
              <li><Link to="/collections/bracelets" className="hover:text-[#8A6D3B]">Bracelets</Link></li>
              <li><Link to="/collections/gifts" className="hover:text-[#8A6D3B]">Thoughtful Gifts</Link></li>
            </ul>
          </div>

          {/* Help Column */}
          <div className="md:col-span-3">
            <h3 className="eyebrow text-[#8A6D3B] mb-4">Client Care</h3>
            <ul className="space-y-2.5 text-[14px] text-[#292725]">
              <li>
                <Link to="/our-story#shipping" className="hover:text-[#8A6D3B]">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link to="/our-story#returns" className="hover:text-[#8A6D3B]">
                  30-Day Returns & Exchanges
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setRingGuideOpen(true)}
                  className="hover:text-[#8A6D3B] cursor-pointer text-left"
                >
                  Ring Sizing Guide
                </button>
              </li>
              <li>
                <Link to="/our-story#faq" className="hover:text-[#8A6D3B]">
                  Care & FAQ
                </Link>
              </li>
              <li>
                <a href="mailto:concierge@orlea-atelier.com" className="hover:text-[#8A6D3B]">
                  concierge@orlea-atelier.com
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Region */}
          <div className="md:col-span-3 space-y-6">
            <div>
              <h3 className="eyebrow text-[#8A6D3B] mb-4">Maison</h3>
              <ul className="space-y-2.5 text-[14px] text-[#292725]">
                <li><Link to="/our-story" className="hover:text-[#8A6D3B]">Our Story</Link></li>
                <li><Link to="/our-story#sustainability" className="hover:text-[#8A6D3B]">Ethical Sourcing</Link></li>
                <li><Link to="/our-story#careers" className="hover:text-[#8A6D3B]">Atelier Careers</Link></li>
              </ul>
            </div>

            <div>
              <label
                htmlFor="region-currency-select"
                className="block eyebrow text-[#68625B] mb-2"
              >
                Region / Currency
              </label>
              <select
                id="region-currency-select"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="w-full bg-[#FAF8F3] border border-[#E5DDD0] px-3 py-2 text-[13px] text-[#292725] focus:border-[#292725] focus:outline-none cursor-pointer"
              >
                {Object.values(CURRENCIES).map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Payment Strip */}
        <div className="mt-14 pt-8 border-t border-[#E5DDD0] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[12px] text-[#68625B]">
          <p>© {new Date().getFullYear()} ORLÉA Atelier. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 uppercase tracking-[0.12em] text-[10px]">
            <span>Visa</span>
            <span aria-hidden="true">·</span>
            <span>Mastercard</span>
            <span aria-hidden="true">·</span>
            <span>Amex</span>
            <span aria-hidden="true">·</span>
            <span>Apple Pay</span>
            <span aria-hidden="true">·</span>
            <span>Shop Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
