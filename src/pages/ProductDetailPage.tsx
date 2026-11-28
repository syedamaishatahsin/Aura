import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, Ruler, ShieldCheck, Star, Truck, ZoomIn } from 'lucide-react';
import { getProductByHandle, getProductsByIds } from '@/src/lib/shopify/client';
import { buildProductJsonLd, formatMoney, getMetalSwatchStyle } from '@/src/lib/utils/format';
import { useStore } from '@/src/store/useStore';
import type { MetalOption, ShopifyProduct } from '@/src/types/commerce';
import { AtelierVisual } from '@/src/components/ui/AtelierVisual';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Badge';
import { Accordion } from '@/src/components/ui/Accordion';
import { ProductCard } from '@/src/components/product/ProductCard';
import { SectionHeading } from '@/src/components/ui/SectionHeading';

export function ProductDetailPage() {
  const { handle = '' } = useParams<{ handle: string }>();
  const currency = useStore((s) => s.currency);
  const wishlistIds = useStore((s) => s.wishlistIds);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const addToCart = useStore((s) => s.addToCart);
  const setRingGuideOpen = useStore((s) => s.setRingGuideOpen);
  const recordProductView = useStore((s) => s.recordProductView);
  const recentlyViewedHandles = useStore((s) => s.recentlyViewedHandles);

  const [product, setProduct] = useState<ShopifyProduct | undefined>(undefined);
  const [completeLook, setCompleteLook] = useState<ShopifyProduct[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [selectedMetal, setSelectedMetal] = useState<MetalOption>('18k Gold Vermeil');
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setActiveImageIndex(0);
    setZoomed(false);

    getProductByHandle(handle).then(async (found) => {
      if (!active) return;
      setProduct(found);
      if (found) {
        recordProductView(found.handle);
        const defaultVar = found.variants[0];
        if (defaultVar) {
          setSelectedMetal(defaultVar.metal);
          setSelectedSize(defaultVar.size);
        }
        const lookItems = await getProductsByIds(found.completeTheLookIds);
        if (active) setCompleteLook(lookItems);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [handle, recordProductView]);

  useEffect(() => {
    const others = recentlyViewedHandles.filter((h) => h !== handle).slice(0, 4);
    if (others.length === 0) {
      setRecentlyViewed([]);
      return;
    }
    Promise.all(others.map((h) => getProductByHandle(h))).then((res) => {
      setRecentlyViewed(res.filter((item): item is ShopifyProduct => Boolean(item)));
    });
  }, [handle, recentlyViewedHandles]);

  const uniqueMetals = useMemo(() => {
    if (!product) return [];
    const seen = new Set<MetalOption>();
    product.variants.forEach((v) => seen.add(v.metal));
    return Array.from(seen);
  }, [product]);

  const sizesForMetal = useMemo(() => {
    if (!product) return [];
    return product.variants
      .filter((v) => v.metal === selectedMetal && v.size)
      .map((v) => v.size as string);
  }, [product, selectedMetal]);

  useEffect(() => {
    if (sizesForMetal.length > 0 && (!selectedSize || !sizesForMetal.includes(selectedSize))) {
      setSelectedSize(sizesForMetal[0]);
    } else if (sizesForMetal.length === 0) {
      setSelectedSize(undefined);
    }
  }, [sizesForMetal, selectedSize]);

  const activeVariant = useMemo(() => {
    if (!product) return undefined;
    return (
      product.variants.find(
        (v) => v.metal === selectedMetal && (!v.size || v.size === selectedSize)
      ) ?? product.variants.find((v) => v.metal === selectedMetal) ?? product.variants[0]
    );
  }, [product, selectedMetal, selectedSize]);

  if (loading) {
    return (
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 aspect-[4/5] bg-[#F0EAE0] animate-pulse" />
        <div className="lg:col-span-5 space-y-4">
          <div className="h-10 bg-[#F0EAE0] w-3/4 animate-pulse" />
          <div className="h-6 bg-[#F0EAE0] w-1/3 animate-pulse" />
          <div className="h-32 bg-[#F0EAE0] w-full animate-pulse" />
        </div>
      </div>
    );
  }

  if (!product || !activeVariant) {
    return (
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-24 text-center">
        <h1 className="font-display text-4xl text-[#292725] mb-3">Piece Not Found</h1>
        <p className="text-[14px] text-[#68625B] mb-6">
          This piece may have moved or belongs to an archived edition.
        </p>
        <Button variant="primary" href="/collections/all">
          Return to Collection
        </Button>
      </div>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);
  const currentImage = product.images[activeImageIndex] ?? product.images[0];
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://orlea-atelier.com';

  return (
    <div className="bg-[#FAF8F3]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildProductJsonLd(product, currency, origin)),
        }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="max-w-[1360px] mx-auto px-5 md:px-10 pt-6 pb-2 text-[12px] text-[#68625B] flex items-center gap-2"
      >
        <Link to="/" className="hover:text-[#292725]">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/collections/${product.category}`} className="capitalize hover:text-[#292725]">
          {product.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#292725] truncate">{product.title}</span>
      </nav>

      {/* Main Contiguous PDP Split */}
      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Image Gallery */}
          <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-24">
            <div className="relative aspect-[4/5] w-full bg-[#F0EAE0] border border-[#E5DDD0] overflow-hidden">
              <div
                className={`w-full h-full transition-transform duration-300 ease-out ${
                  zoomed ? 'scale-125 cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                onClick={() => setZoomed((z) => !z)}
              >
                <AtelierVisual
                  motif={currentImage.motif}
                  metalTone={selectedMetal}
                  view={currentImage.view}
                  altText={currentImage.altText}
                />
              </div>

              {product.badge && (
                <div className="absolute top-4 left-4">
                  <Badge>{product.badge}</Badge>
                </div>
              )}

              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                className="absolute bottom-4 right-4 bg-[#FAF8F3]/90 border border-[#E5DDD0] p-2.5 text-[#292725] hover:border-[#292725] cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => {
                      setActiveImageIndex(idx);
                      setZoomed(false);
                    }}
                    aria-label={`View angle ${idx + 1}: ${img.altText}`}
                    className={`aspect-square bg-[#F0EAE0] border overflow-hidden cursor-pointer ${
                      activeImageIndex === idx ? 'border-[#292725]' : 'border-[#E5DDD0]'
                    }`}
                  >
                    <AtelierVisual
                      motif={img.motif}
                      metalTone={selectedMetal}
                      view={img.view}
                      altText={img.altText}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="lg:col-span-5 space-y-7">
            <div className="pb-6 border-b border-[#E5DDD0]">
              <p className="eyebrow text-[#8A6D3B] mb-2 capitalize">{product.category}</p>
              <h1 className="font-display text-4xl md:text-5xl text-[#292725] leading-[1.1] mb-3">
                {product.title}
              </h1>
              <p className="text-[14px] text-[#68625B] mb-4">{product.subtitle}</p>
              <p className="font-display text-3xl text-[#292725] tabular-nums">
                {formatMoney(activeVariant.price.amount, currency)}
              </p>
            </div>

            <p className="text-[15px] leading-[1.7] text-[#292725]/90">{product.description}</p>

            {/* Metal Selector */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="eyebrow text-[#68625B]">Metal</span>
                <span className="text-[13px] text-[#292725] font-medium">{selectedMetal}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {uniqueMetals.map((metal) => {
                  const swatch = getMetalSwatchStyle(metal);
                  const active = selectedMetal === metal;
                  return (
                    <button
                      key={metal}
                      type="button"
                      onClick={() => setSelectedMetal(metal)}
                      aria-pressed={active}
                      className={`flex items-center gap-2.5 px-3.5 py-2 border text-[13px] transition-colors cursor-pointer ${
                        active
                          ? 'border-[#292725] bg-[#F0EAE0] text-[#292725]'
                          : 'border-[#E5DDD0] bg-[#FAF8F3] text-[#68625B] hover:border-[#292725]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-[#292725]/20 shrink-0"
                        style={{ background: swatch.background }}
                      />
                      <span>{metal}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector (if applicable) */}
            {sizesForMetal.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="eyebrow text-[#68625B]">
                    {product.category === 'rings' ? 'Ring Size' : 'Length'}
                  </span>
                  {product.category === 'rings' && (
                    <button
                      type="button"
                      onClick={() => setRingGuideOpen(true)}
                      className="inline-flex items-center gap-1.5 text-[12px] text-[#292725] border-b border-[#C6A56B] pb-0.5 hover:text-[#8A6D3B] cursor-pointer"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>Size Guide</span>
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {sizesForMetal.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      aria-pressed={selectedSize === sz}
                      className={`min-w-[48px] h-11 px-4 border text-[13px] tabular-nums transition-colors cursor-pointer ${
                        selectedSize === sz
                          ? 'border-[#292725] bg-[#292725] text-[#FAF8F3]'
                          : 'border-[#E5DDD0] bg-[#FAF8F3] text-[#292725] hover:border-[#292725]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Primary Add to Bag + Wishlist */}
            <div className="flex items-stretch gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                className="flex-1"
                onClick={() =>
                  addToCart({
                    product,
                    variantId: activeVariant.id,
                    variantTitle: activeVariant.title,
                    metal: activeVariant.metal,
                    size: activeVariant.size,
                    unitPriceUsd: parseFloat(activeVariant.price.amount),
                    motif: currentImage.motif,
                    quantity: 1,
                  })
                }
              >
                Add to Bag · {formatMoney(activeVariant.price.amount, currency)}
              </Button>

              <button
                type="button"
                aria-pressed={isWishlisted}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                onClick={() => toggleWishlist(product.id, product.title)}
                className="w-14 border border-[#292725] bg-[#FAF8F3] flex items-center justify-center text-[#292725] hover:bg-[#F0EAE0] transition-colors cursor-pointer"
              >
                <Heart
                  className="w-5 h-5"
                  fill={isWishlisted ? '#8A6D3B' : 'none'}
                  stroke={isWishlisted ? '#8A6D3B' : 'currentColor'}
                />
              </button>
            </div>

            {/* Purchase Trust Signals */}
            <div className="bg-[#F0EAE0] border border-[#E5DDD0] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12px] text-[#292725]">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-[#8A6D3B] shrink-0" />
                <span>Complimentary gift box & insured shipping $150+</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#8A6D3B] shrink-0" />
                <span>Free 30-day returns & 2-year atelier warranty</span>
              </div>
            </div>

            {/* Spec Accordions */}
            <Accordion
              defaultValue="materials"
              items={[
                {
                  id: 'materials',
                  title: 'Materials & Dimensions',
                  content: (
                    <div className="space-y-2">
                      <p>
                        <strong className="text-[#292725]">Materials:</strong>{' '}
                        {product.materials.join(' · ')}
                      </p>
                      <p>
                        <strong className="text-[#292725]">Dimensions:</strong> {product.dimensions}
                      </p>
                      <p className="text-[12px]">SKU: {activeVariant.sku}</p>
                    </div>
                  ),
                },
                {
                  id: 'care',
                  title: 'Jewellery Care',
                  content: <p>{product.careInstructions}</p>,
                },
                {
                  id: 'shipping',
                  title: 'Shipping & 30-Day Returns',
                  content: (
                    <p>
                      Orders dispatch within 1–2 business days in our signature ivory linen
                      presentation box. Enjoy complimentary insured shipping on orders over $150 and
                      easy 30-day returns or exchanges.
                    </p>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Judge.me-Ready Client Reviews */}
      <section className="border-t border-[#E5DDD0] py-16 md:py-20 bg-[#FAF8F3]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#E5DDD0]">
            <div>
              <p className="eyebrow text-[#8A6D3B] mb-2">Client Notes</p>
              <h2 className="font-display text-3xl md:text-4xl text-[#292725]">
                Verified Reviews
              </h2>
            </div>
            <div className="flex items-center gap-2 text-[14px] text-[#292725]">
              <div className="flex items-center gap-0.5 text-[#8A6D3B]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#8A6D3B]" />
                ))}
              </div>
              <span className="tabular-nums">
                {product.reviews.length > 0
                  ? `5.0 (${product.reviews.length} reviews)`
                  : 'Crafted in small studio batches'}
              </span>
            </div>
          </div>

          {product.reviews.length === 0 ? (
            <p className="text-[14px] text-[#68625B]">
              Be the first to share a note on the {product.title} after your order arrives.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.reviews.map((rev) => (
                <article key={rev.id} className="border border-[#E5DDD0] p-6 bg-[#FAF8F3]">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5 text-[#8A6D3B]">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-[#8A6D3B]" />
                      ))}
                    </div>
                    <span className="text-[12px] text-[#68625B] tabular-nums">{rev.date}</span>
                  </div>
                  <h3 className="font-display text-2xl text-[#292725] mb-2">{rev.title}</h3>
                  <p className="text-[14px] text-[#68625B] leading-relaxed mb-4">{rev.body}</p>
                  <p className="text-[12px] text-[#292725]">
                    {rev.author} · {rev.location} · {rev.metalPurchased}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Complete the Look */}
      {completeLook.length > 0 && (
        <section className="border-t border-[#E5DDD0] py-16 md:py-20 bg-[#F0EAE0]">
          <div className="max-w-[1360px] mx-auto px-5 md:px-10">
            <SectionHeading
              eyebrow="Styled Together"
              title="Complete the Look"
              linkLabel="Shop All"
              linkHref="/collections/all"
            />
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {completeLook.map((item) => (
                <li key={item.id}>
                  <ProductCard product={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="border-t border-[#E5DDD0] py-16 md:py-20 bg-[#FAF8F3]">
          <div className="max-w-[1360px] mx-auto px-5 md:px-10">
            <SectionHeading eyebrow="Your Trail" title="Recently Viewed" />
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {recentlyViewed.map((item) => (
                <li key={item.id}>
                  <ProductCard product={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
