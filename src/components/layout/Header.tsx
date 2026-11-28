import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '@/src/store/useStore';
import { AtelierVisual } from '@/src/components/ui/AtelierVisual';
import type { VisualMotif } from '@/src/types/commerce';

interface MegaMenuData {
  label: string;
  href: string;
  featuredTitle: string;
  featuredSubtitle: string;
  featuredHref: string;
  featuredMotif: VisualMotif;
  links: Array<{ label: string; href: string }>;
}

const NAV_ITEMS: Array<{ label: string; href: string; megaKey?: string }> = [
  { label: 'New In', href: '/collections/new-in' },
  { label: 'Earrings', href: '/collections/earrings', megaKey: 'earrings' },
  { label: 'Necklaces', href: '/collections/necklaces', megaKey: 'necklaces' },
  { label: 'Rings', href: '/collections/rings', megaKey: 'rings' },
  { label: 'Bracelets', href: '/collections/bracelets', megaKey: 'bracelets' },
  { label: 'Gifts', href: '/collections/gifts' },
  { label: 'Our Story', href: '/our-story' },
];

const MEGA_MENUS: Record<string, MegaMenuData> = {
  earrings: {
    label: 'Earrings',
    href: '/collections/earrings',
    featuredTitle: 'Solène Sculpted Hoops',
    featuredSubtitle: '2.5-micron 18k gold vermeil',
    featuredHref: '/products/solene-sculpted-hoops',
    featuredMotif: 'sculpted-hoop',
    links: [
      { label: 'All Earrings', href: '/collections/earrings' },
      { label: 'Sculpted Hoops', href: '/collections/earrings?occasion=Everyday' },
      { label: 'Pavé Huggies', href: '/products/lumiere-pave-huggies' },
      { label: 'Freshwater Pearl Drops', href: '/products/margaux-pearl-drops' },
      { label: 'Architectural Studs', href: '/products/noemi-bar-studs' },
    ],
  },
  necklaces: {
    label: 'Necklaces',
    href: '/collections/necklaces',
    featuredTitle: 'Riviera Herringbone Chain',
    featuredSubtitle: 'Fluid 3.2mm flat link',
    featuredHref: '/products/riviera-herringbone-chain',
    featuredMotif: 'herringbone-chain',
    links: [
      { label: 'All Necklaces', href: '/collections/necklaces' },
      { label: 'Herringbone & Chains', href: '/products/riviera-herringbone-chain' },
      { label: 'Heirloom Lockets', href: '/products/claire-oval-locket' },
      { label: 'Cultured Pearl Strands', href: '/products/valerie-pearl-strand' },
      { label: '14k Solid Gold Layering', href: '/products/elodie-fine-cable-chain' },
    ],
  },
  rings: {
    label: 'Rings',
    href: '/collections/rings',
    featuredTitle: 'Céleste Oval Signet',
    featuredSubtitle: 'Flush-set white sapphire',
    featuredHref: '/products/celeste-oval-signet',
    featuredMotif: 'signet-ring',
    links: [
      { label: 'All Rings', href: '/collections/rings' },
      { label: 'Signet Rings', href: '/products/celeste-oval-signet' },
      { label: 'Architectural Domes', href: '/products/aurelie-dome-band' },
      { label: 'Solitaires', href: '/products/seraphine-solitaire-ring' },
      { label: 'Stacking Bands', href: '/products/ines-twisted-stacker' },
    ],
  },
  bracelets: {
    label: 'Bracelets',
    href: '/collections/bracelets',
    featuredTitle: 'Atelier Open Cuff',
    featuredSubtitle: 'Hand-burnished 5mm silhouette',
    featuredHref: '/products/atelier-open-cuff',
    featuredMotif: 'cuff-bracelet',
    links: [
      { label: 'All Bracelets', href: '/collections/bracelets' },
      { label: 'Open Cuffs', href: '/products/atelier-open-cuff' },
      { label: 'Tennis Bracelets', href: '/products/vesper-tennis-bracelet' },
      { label: 'Fine Curb Chains', href: '/products/paloma-curb-bracelet' },
      { label: 'Hinged Bangles', href: '/products/lucia-hinged-bangle' },
    ],
  },
};

export function Header() {
  const location = useLocation();
  const cartLines = useStore((s) => s.cartLines);
  const wishlistIds = useStore((s) => s.wishlistIds);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const setSearchOpen = useStore((s) => s.setSearchOpen);
  const isMobileMenuOpen = useStore((s) => s.isMobileMenuOpen);
  const setMobileMenuOpen = useStore((s) => s.setMobileMenuOpen);

  const [activeMega, setActiveMega] = useState<string | null>(null);

  const cartCount = cartLines.reduce((sum, l) => sum + l.quantity, 0);
  const wishlistCount = wishlistIds.length;

  useEffect(() => {
    setActiveMega(null);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search, setMobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveMega(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const megaData = activeMega ? MEGA_MENUS[activeMega] : null;

  return (
    <header
      className="sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur-sm border-b border-[#E5DDD0]"
      onMouseLeave={() => setActiveMega(null)}
    >
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 lg:px-10 h-16 md:h-[72px] flex items-center justify-between gap-4 md:gap-8">
        {/* Mobile Hamburger */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 -ml-2 text-[#292725] hover:text-[#8A6D3B] cursor-pointer"
          >
            <Menu className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Wordmark */}
        <Link
          to="/"
          className="font-display text-[26px] md:text-[30px] tracking-[0.14em] text-[#292725] whitespace-nowrap shrink-0"
        >
          ORLÉA
        </Link>

        {/* Desktop Primary Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.label}
                to={item.href}
                onMouseEnter={() => setActiveMega(item.megaKey ?? null)}
                onFocus={() => setActiveMega(item.megaKey ?? null)}
                className={`text-[12px] uppercase tracking-[0.14em] whitespace-nowrap shrink-0 py-2 border-b transition-colors duration-200 ${
                  isActive
                    ? 'text-[#292725] border-[#C6A56B]'
                    : 'text-[#292725]/85 border-transparent hover:text-[#8A6D3B] hover:border-[#C6A56B]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Icon Actions */}
        <div className="flex items-center gap-1 md:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search pieces"
            className="w-10 h-10 flex items-center justify-center text-[#292725] hover:text-[#8A6D3B] transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px] stroke-[1.5]" />
          </button>

          <Link
            to="/account"
            aria-label="Account"
            className="hidden sm:flex w-10 h-10 items-center justify-center text-[#292725] hover:text-[#8A6D3B] transition-colors"
          >
            <User className="w-[18px] h-[18px] stroke-[1.5]" />
          </Link>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount} saved items)`}
            className="w-10 h-10 flex items-center justify-center text-[#292725] hover:text-[#8A6D3B] transition-colors relative"
          >
            <Heart className="w-[18px] h-[18px] stroke-[1.5]" />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1 text-[10px] font-semibold tabular-nums text-[#8A6D3B]">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="w-10 h-10 flex items-center justify-center text-[#292725] hover:text-[#8A6D3B] transition-colors relative cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px] stroke-[1.5]" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1 text-[10px] font-semibold tabular-nums text-[#292725] bg-[#C6A56B]/35 px-1 leading-tight">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menu */}
      {megaData && (
        <div className="hidden lg:block absolute left-0 right-0 bg-[#FAF8F3] border-b border-[#E5DDD0] shadow-[0_12px_32px_-4px_rgba(41,39,37,0.06)]">
          <div className="max-w-[1360px] mx-auto px-10 py-8 grid grid-cols-12 gap-8">
            <div className="col-span-4">
              <p className="eyebrow text-[#8A6D3B] mb-4">{megaData.label}</p>
              <ul className="space-y-2.5">
                {megaData.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      onClick={() => setActiveMega(null)}
                      className="text-[14px] text-[#292725] hover:text-[#8A6D3B] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-4 border-l border-[#E5DDD0] pl-8">
              <p className="eyebrow text-[#68625B] mb-4">Precious Metals</p>
              <ul className="space-y-2.5 text-[14px] text-[#68625B]">
                <li>
                  <Link
                    to={`${megaData.href}?metal=18k+Gold+Vermeil`}
                    onClick={() => setActiveMega(null)}
                    className="hover:text-[#292725]"
                  >
                    18k Gold Vermeil
                  </Link>
                </li>
                <li>
                  <Link
                    to={`${megaData.href}?metal=14k+Solid+Gold`}
                    onClick={() => setActiveMega(null)}
                    className="hover:text-[#292725]"
                  >
                    14k Solid Gold
                  </Link>
                </li>
                <li>
                  <Link
                    to={`${megaData.href}?metal=925+Sterling+Silver`}
                    onClick={() => setActiveMega(null)}
                    className="hover:text-[#292725]"
                  >
                    925 Sterling Silver
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-4">
              <Link
                to={megaData.featuredHref}
                onClick={() => setActiveMega(null)}
                className="group flex items-center gap-5 bg-[#F0EAE0] p-4 border border-[#E5DDD0] hover:border-[#C6A56B] transition-colors"
              >
                <div className="w-24 h-28 shrink-0 overflow-hidden bg-[#FAF8F3]">
                  <AtelierVisual
                    motif={megaData.featuredMotif}
                    altText={megaData.featuredTitle}
                  />
                </div>
                <div>
                  <p className="eyebrow text-[#8A6D3B] mb-1">Featured Piece</p>
                  <p className="font-display text-2xl text-[#292725] group-hover:text-[#8A6D3B] transition-colors">
                    {megaData.featuredTitle}
                  </p>
                  <p className="text-[12px] text-[#68625B] mt-1">{megaData.featuredSubtitle}</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Full-Height Accessible Drawer */}
      <Dialog.Root open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#292725]/35" />
          <Dialog.Content className="fixed inset-y-0 left-0 z-50 w-full max-w-sm bg-[#FAF8F3] border-r border-[#E5DDD0] flex flex-col">
            <div className="flex items-center justify-between px-6 h-16 border-b border-[#E5DDD0]">
              <Dialog.Title className="font-display text-2xl tracking-[0.14em] text-[#292725]">
                ORLÉA
              </Dialog.Title>
              <Dialog.Description className="sr-only">
                Mobile navigation menu
              </Dialog.Description>
              <Dialog.Close
                aria-label="Close navigation menu"
                className="p-2 text-[#292725] hover:text-[#8A6D3B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </Dialog.Close>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-6 py-6">
              <ul className="divide-y divide-[#E5DDD0]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-4 font-display text-2xl text-[#292725] hover:text-[#8A6D3B]"
                    >
                      <span>{item.label}</span>
                      <span className="text-[12px] font-sans uppercase tracking-[0.14em] text-[#68625B]">
                        View
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-[#E5DDD0] space-y-4">
                <Link
                  to="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-[13px] uppercase tracking-[0.14em] text-[#292725]"
                >
                  <User className="w-4 h-4" />
                  <span>Account & Orders</span>
                </Link>
                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-[13px] uppercase tracking-[0.14em] text-[#292725]"
                >
                  <Heart className="w-4 h-4" />
                  <span>Wishlist ({wishlistCount})</span>
                </Link>
              </div>
            </nav>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  );
}
