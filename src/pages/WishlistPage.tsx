import { useEffect, useState } from 'react';
import { getProductsByIds } from '@/src/lib/shopify/client';
import { useStore } from '@/src/store/useStore';
import type { ShopifyProduct } from '@/src/types/commerce';
import { ProductCard } from '@/src/components/product/ProductCard';
import { Button } from '@/src/components/ui/Button';

export function WishlistPage() {
  const wishlistIds = useStore((s) => s.wishlistIds);
  const [products, setProducts] = useState<ShopifyProduct[]>([]);

  useEffect(() => {
    getProductsByIds(wishlistIds).then(setProducts);
  }, [wishlistIds]);

  return (
    <div className="bg-[#FAF8F3] min-h-[65vh]">
      <section className="bg-[#F0EAE0] border-b border-[#E5DDD0] py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <p className="eyebrow text-[#8A6D3B] mb-3">Saved Pieces</p>
          <h1 className="font-display text-4xl md:text-6xl text-[#292725]">Your Wishlist</h1>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-14">
        {products.length === 0 ? (
          <div className="border border-[#E5DDD0] p-12 text-center max-w-lg mx-auto">
            <h2 className="font-display text-3xl text-[#292725] mb-3">
              No saved pieces yet
            </h2>
            <p className="text-[14px] text-[#68625B] mb-6 leading-relaxed">
              Select the heart icon on any piece to curate your personal edit for future gifting or
              layering.
            </p>
            <Button variant="primary" href="/collections/all">
              Explore Collection
            </Button>
          </div>
        ) : (
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-7">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
