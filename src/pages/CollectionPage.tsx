import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { SlidersHorizontal, X } from 'lucide-react';
import { getCollectionByHandle, getProducts } from '@/src/lib/shopify/client';
import type {
  CategorySlug,
  MetalOption,
  OccasionTag,
  ShopifyCollection,
  ShopifyProduct,
} from '@/src/types/commerce';
import { ProductCard } from '@/src/components/product/ProductCard';
import { Button } from '@/src/components/ui/Button';

const METALS: Array<MetalOption | 'All'> = [
  'All',
  '18k Gold Vermeil',
  '14k Solid Gold',
  '925 Sterling Silver',
  'Rose Gold Vermeil',
];

const OCCASIONS: Array<OccasionTag | 'All'> = ['All', 'Everyday', 'Gifting', 'Evening', 'Bridal'];

const PRICE_CAPS: Array<{ label: string; value: number | undefined }> = [
  { label: 'All Prices', value: undefined },
  { label: 'Under $150', value: 150 },
  { label: 'Under $250', value: 250 },
  { label: 'Under $400', value: 400 },
];

export function CollectionPage() {
  const { slug = 'all' } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();

  const initialMetal = (searchParams.get('metal') as MetalOption | null) ?? 'All';
  const initialOccasion = (searchParams.get('occasion') as OccasionTag | null) ?? 'All';

  const [collection, setCollection] = useState<ShopifyCollection | undefined>(undefined);
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const [metal, setMetal] = useState<MetalOption | 'All'>(initialMetal);
  const [occasion, setOccasion] = useState<OccasionTag | 'All'>(initialOccasion);
  const [maxPriceUsd, setMaxPriceUsd] = useState<number | undefined>(undefined);
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>('featured');
  const [visibleCount, setVisibleCount] = useState(8);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setMetal((searchParams.get('metal') as MetalOption | null) ?? 'All');
    setOccasion((searchParams.get('occasion') as OccasionTag | null) ?? 'All');
    setVisibleCount(8);
  }, [slug, searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      getCollectionByHandle(slug),
      getProducts({
        category: slug as CategorySlug,
        metal,
        occasion,
        maxPriceUsd,
        sort,
      }),
    ]).then(([col, items]) => {
      if (!active) return;
      setCollection(col);
      setProducts(items);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [slug, metal, occasion, maxPriceUsd, sort]);

  const visibleProducts = useMemo(
    () => products.slice(0, visibleCount),
    [products, visibleCount]
  );

  const hasActiveFilters = metal !== 'All' || occasion !== 'All' || maxPriceUsd !== undefined;

  const resetFilters = () => {
    setMetal('All');
    setOccasion('All');
    setMaxPriceUsd(undefined);
    setSort('featured');
  };

  const filterControls = (
    <div className="space-y-8">
      <div>
        <h3 className="eyebrow text-[#8A6D3B] mb-3">Metal</h3>
        <div className="space-y-2">
          {METALS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMetal(m)}
              className={`block w-full text-left py-1.5 text-[14px] transition-colors cursor-pointer ${
                metal === m
                  ? 'text-[#292725] font-semibold underline underline-offset-4 decoration-[#C6A56B]'
                  : 'text-[#68625B] hover:text-[#292725]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-[#E5DDD0]">
        <h3 className="eyebrow text-[#8A6D3B] mb-3">Occasion</h3>
        <div className="space-y-2">
          {OCCASIONS.map((occ) => (
            <button
              key={occ}
              type="button"
              onClick={() => setOccasion(occ)}
              className={`block w-full text-left py-1.5 text-[14px] transition-colors cursor-pointer ${
                occasion === occ
                  ? 'text-[#292725] font-semibold underline underline-offset-4 decoration-[#C6A56B]'
                  : 'text-[#68625B] hover:text-[#292725]'
              }`}
            >
              {occ}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-[#E5DDD0]">
        <h3 className="eyebrow text-[#8A6D3B] mb-3">Price</h3>
        <div className="space-y-2">
          {PRICE_CAPS.map((cap) => (
            <button
              key={cap.label}
              type="button"
              onClick={() => setMaxPriceUsd(cap.value)}
              className={`block w-full text-left py-1.5 text-[14px] transition-colors cursor-pointer ${
                maxPriceUsd === cap.value
                  ? 'text-[#292725] font-semibold underline underline-offset-4 decoration-[#C6A56B]'
                  : 'text-[#68625B] hover:text-[#292725]'
              }`}
            >
              {cap.label}
            </button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <div className="pt-4">
          <Button variant="secondary" size="sm" onClick={resetFilters}>
            Reset Filters
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-[#FAF8F3]">
      {/* Collection Hero Header */}
      <section className="bg-[#F0EAE0] border-b border-[#E5DDD0] py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <p className="eyebrow text-[#8A6D3B] mb-3">
            {collection?.eyebrow ?? 'Permanent Collection'}
          </p>
          <h1 className="font-display text-4xl md:text-6xl text-[#292725] mb-4">
            {collection?.title ?? 'Fine Jewellery'}
          </h1>
          <p className="text-[15px] md:text-[16px] text-[#68625B] max-w-xl leading-relaxed">
            {collection?.description ??
              'Timeless everyday silhouettes crafted in 18k gold vermeil, recycled sterling silver, and solid 14k gold.'}
          </p>
        </div>
      </section>

      {/* Toolbar & Grid */}
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-10 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E5DDD0]">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 border border-[#292725] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#292725] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filter</span>
            </button>
            <p className="text-[13px] text-[#68625B] tabular-nums">
              {products.length} {products.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="collection-sort" className="eyebrow text-[#68625B]">
              Sort
            </label>
            <select
              id="collection-sort"
              value={sort}
              onChange={(e) =>
                setSort(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'newest')
              }
              className="bg-[#FAF8F3] border border-[#E5DDD0] px-3 py-2 text-[13px] text-[#292725] focus:border-[#292725] focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3 pr-6 border-r border-[#E5DDD0]">
            {filterControls}
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="aspect-[4/5] bg-[#F0EAE0] animate-pulse" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="py-16 text-center border border-[#E5DDD0] bg-[#FAF8F3] px-6">
                <p className="font-display text-3xl text-[#292725] mb-3">
                  No pieces match your selection
                </p>
                <p className="text-[14px] text-[#68625B] mb-6">
                  Try adjusting your metal, occasion, or price filter to explore more silhouettes.
                </p>
                <Button variant="secondary" onClick={resetFilters}>
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <>
                <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {visibleProducts.map((product) => (
                    <li key={product.id}>
                      <ProductCard product={product} />
                    </li>
                  ))}
                </ul>

                {visibleCount < products.length && (
                  <div className="mt-12 text-center">
                    <Button
                      variant="secondary"
                      onClick={() => setVisibleCount((prev) => prev + 6)}
                    >
                      Load More Pieces
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Dialog.Root open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#292725]/35" />
          <Dialog.Content className="fixed inset-y-0 left-0 z-50 w-full max-w-xs bg-[#FAF8F3] border-r border-[#E5DDD0] p-6 flex flex-col">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E5DDD0]">
              <Dialog.Title className="font-display text-2xl text-[#292725]">
                Refine Selection
              </Dialog.Title>
              <Dialog.Description className="sr-only">
                Filter pieces by metal, occasion, and price.
              </Dialog.Description>
              <Dialog.Close
                aria-label="Close filters"
                className="p-2 text-[#292725] hover:text-[#8A6D3B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </Dialog.Close>
            </div>
            <div className="flex-1 overflow-y-auto atelier-scroll">{filterControls}</div>
            <div className="pt-4 border-t border-[#E5DDD0]">
              <Button
                variant="primary"
                className="w-full"
                onClick={() => setMobileFilterOpen(false)}
              >
                Show {products.length} Pieces
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
