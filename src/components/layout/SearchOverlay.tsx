import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '@/src/store/useStore';
import { searchProducts } from '@/src/lib/shopify/client';
import type { ShopifyProduct } from '@/src/types/commerce';
import { formatMoney } from '@/src/lib/utils/format';
import { AtelierVisual } from '@/src/components/ui/AtelierVisual';

const SUGGESTED_TERMS = ['Hoops', 'Herringbone', 'Signet', '14k Solid Gold', 'Pearl', 'Cuff'];

export function SearchOverlay() {
  const isOpen = useStore((s) => s.isSearchOpen);
  const setOpen = useStore((s) => s.setSearchOpen);
  const currency = useStore((s) => s.currency);
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ShopifyProduct[]>([]);

  useEffect(() => {
    let active = true;
    if (!query.trim()) {
      setResults([]);
      return;
    }
    searchProducts(query).then((res) => {
      if (active) setResults(res.slice(0, 6));
    });
    return () => {
      active = false;
    };
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setOpen(false);
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#292725]/35" />
        <Dialog.Content className="fixed top-0 left-0 right-0 z-50 bg-[#FAF8F3] border-b border-[#E5DDD0] px-5 md:px-10 py-8 max-h-[85vh] overflow-y-auto atelier-scroll">
          <Dialog.Title className="sr-only">Search ORLÉA Jewellery</Dialog.Title>
          <Dialog.Description className="sr-only">
            Type to search by piece name, metal, or occasion.
          </Dialog.Description>

          <div className="max-w-[1360px] mx-auto">
            <div className="flex items-center justify-between gap-4 border-b border-[#292725] pb-3">
              <form onSubmit={handleSubmit} className="flex-1 flex items-center gap-3">
                <Search className="w-5 h-5 text-[#68625B] shrink-0" aria-hidden="true" />
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search hoops, herringbone chains, signet rings, 14k gold..."
                  aria-label="Search fine jewellery"
                  className="w-full bg-transparent text-[16px] md:text-[18px] text-[#292725] placeholder:text-[#68625B]/70 focus:outline-none"
                />
                {query.trim() && (
                  <button
                    type="submit"
                    className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#292725] hover:text-[#8A6D3B] whitespace-nowrap cursor-pointer"
                  >
                    View All
                  </button>
                )}
              </form>
              <Dialog.Close
                aria-label="Close search"
                className="p-2 text-[#292725] hover:text-[#8A6D3B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </Dialog.Close>
            </div>

            {/* Quick suggestions when empty */}
            {!query.trim() ? (
              <div className="pt-6">
                <p className="eyebrow text-[#68625B] mb-3">Popular Searches</p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_TERMS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="px-3.5 py-2 border border-[#E5DDD0] bg-[#FAF8F3] text-[13px] text-[#292725] hover:border-[#292725] hover:bg-[#F0EAE0] transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="pt-6">
                {results.length === 0 ? (
                  <p className="text-[14px] text-[#68625B]">
                    No pieces found for "{query}". Try searching by category such as earrings, rings, or vermeil.
                  </p>
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="eyebrow text-[#68625B]">Instant Results</p>
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          navigate(`/search?q=${encodeURIComponent(query.trim())}`);
                        }}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#292725] border-b border-[#C6A56B] pb-0.5 cursor-pointer"
                      >
                        <span>All Results</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {results.map((product) => (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => {
                            setOpen(false);
                            navigate(`/products/${product.handle}`);
                          }}
                          className="flex items-center gap-4 p-2.5 border border-[#E5DDD0] hover:border-[#C6A56B] text-left transition-colors cursor-pointer"
                        >
                          <div className="w-16 h-20 bg-[#F0EAE0] shrink-0 overflow-hidden">
                            <AtelierVisual
                              motif={product.images[0].motif}
                              metalTone={product.images[0].metalTone}
                              altText={product.title}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-display text-[18px] text-[#292725] truncate">
                              {product.title}
                            </p>
                            <p className="text-[12px] text-[#68625B] capitalize">
                              {product.category}
                            </p>
                            <p className="text-[13px] font-medium text-[#292725] tabular-nums mt-1">
                              {formatMoney(product.priceRange.minVariantPrice.amount, currency)}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
