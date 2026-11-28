import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import type { MetalOption, ShopifyProduct } from '@/src/types/commerce';
import { formatMoney, getMetalSwatchStyle } from '@/src/lib/utils/format';
import { useStore } from '@/src/store/useStore';
import { AtelierVisual } from '@/src/components/ui/AtelierVisual';
import { Badge } from '@/src/components/ui/Badge';

export interface ProductCardProps {
  product: ShopifyProduct;
  showNewBadgeOnly?: boolean;
}

export function ProductCard({ product, showNewBadgeOnly = false }: ProductCardProps) {
  const currency = useStore((s) => s.currency);
  const wishlistIds = useStore((s) => s.wishlistIds);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const addToCart = useStore((s) => s.addToCart);

  const uniqueMetals = useMemo(() => {
    const seen = new Set<MetalOption>();
    product.variants.forEach((v) => seen.add(v.metal));
    return Array.from(seen);
  }, [product.variants]);

  const [selectedMetal, setSelectedMetal] = useState<MetalOption>(
    uniqueMetals[0] ?? '18k Gold Vermeil'
  );

  const activeVariant = useMemo(() => {
    return (
      product.variants.find((v) => v.metal === selectedMetal) ?? product.variants[0]
    );
  }, [product.variants, selectedMetal]);

  const isWishlisted = wishlistIds.includes(product.id);
  const studioImage = product.images[0];
  const editorialImage = product.images[1] ?? product.images[0];
  const isSingleVariant = product.variants.length === 1;

  const displayBadge = showNewBadgeOnly
    ? product.isNewArrival
      ? 'New'
      : undefined
    : product.badge;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!activeVariant) return;
    addToCart({
      product,
      variantId: activeVariant.id,
      variantTitle: activeVariant.title,
      metal: activeVariant.metal,
      size: activeVariant.size,
      unitPriceUsd: parseFloat(activeVariant.price.amount),
      motif: studioImage.motif,
      quantity: 1,
    });
  };

  return (
    <article className="group flex flex-col border border-[#E5DDD0] bg-[#FAF8F3] transition-colors duration-200 hover:border-[#C6A56B]">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F0EAE0]">
        <Link
          to={`/products/${product.handle}`}
          className="block w-full h-full relative"
          aria-label={`View ${product.title}`}
        >
          <div className="absolute inset-0 transition-opacity duration-300 ease-out group-hover:opacity-0">
            <AtelierVisual
              motif={studioImage.motif}
              metalTone={selectedMetal}
              view="studio"
              altText={studioImage.altText}
            />
          </div>
          <div className="absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
            <AtelierVisual
              motif={editorialImage.motif}
              metalTone={selectedMetal}
              view="editorial"
              altText={editorialImage.altText}
            />
          </div>
        </Link>

        {displayBadge && (
          <div className="absolute top-3 left-3 pointer-events-none">
            <Badge>{displayBadge}</Badge>
          </div>
        )}

        <button
          type="button"
          aria-pressed={isWishlisted}
          aria-label={
            isWishlisted
              ? `Remove ${product.title} from wishlist`
              : `Save ${product.title} to wishlist`
          }
          onClick={() => toggleWishlist(product.id, product.title)}
          className="absolute top-2.5 right-2.5 w-10 h-10 flex items-center justify-center bg-[#FAF8F3]/85 border border-[#E5DDD0] text-[#292725] hover:border-[#292725] transition-colors cursor-pointer"
        >
          <Heart
            className="w-4 h-4"
            fill={isWishlisted ? '#8A6D3B' : 'none'}
            stroke={isWishlisted ? '#8A6D3B' : 'currentColor'}
          />
        </button>

        {/* Quick Add control */}
        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={
            isSingleVariant
              ? `Quick add ${product.title}`
              : `Quick add ${product.title} in ${activeVariant?.title}`
          }
          className="
            absolute bottom-3 left-3 right-3 h-10
            bg-[#FAF8F3]/95 border border-[#292725] text-[#292725]
            flex items-center justify-center gap-2
            text-[11px] font-semibold uppercase tracking-[0.14em]
            opacity-100 lg:opacity-0 lg:translate-y-1 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:focus-visible:opacity-100
            hover:bg-[#292725] hover:text-[#FAF8F3]
            transition-all duration-200 cursor-pointer
          "
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isSingleVariant ? 'Quick Add' : `Quick Add · ${activeVariant?.size ?? selectedMetal.split(' ')[0]}`}</span>
        </button>
      </div>

      <div className="p-4 md:p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-start justify-between gap-3">
            <Link
              to={`/products/${product.handle}`}
              className="font-display text-[20px] leading-snug text-[#292725] hover:text-[#8A6D3B] transition-colors"
            >
              {product.title}
            </Link>
            <span className="text-[14px] font-medium text-[#292725] tabular-nums whitespace-nowrap pt-1">
              {formatMoney(activeVariant?.price.amount ?? product.priceRange.minVariantPrice.amount, currency)}
            </span>
          </div>
          <p className="text-[12px] text-[#68625B] mt-1 truncate">{selectedMetal}</p>
        </div>

        {/* Metal Swatches */}
        <div className="flex items-center gap-2.5 pt-1" role="group" aria-label={`Metal options for ${product.title}`}>
          {uniqueMetals.map((metal) => {
            const swatch = getMetalSwatchStyle(metal);
            const active = selectedMetal === metal;
            return (
              <button
                key={metal}
                type="button"
                onClick={() => setSelectedMetal(metal)}
                aria-label={swatch.label}
                aria-pressed={active}
                title={swatch.label}
                className={`w-5 h-5 rounded-full p-[2px] border transition-colors cursor-pointer ${
                  active ? 'border-[#292725]' : 'border-transparent hover:border-[#D1C5B5]'
                }`}
              >
                <span
                  className="block w-full h-full rounded-full border border-[#292725]/15"
                  style={{ background: swatch.background }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
