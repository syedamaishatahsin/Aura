import type { ShopifyProduct } from '@/src/types/commerce';
import { ProductCard } from '@/src/components/product/ProductCard';
import { SectionHeading } from '@/src/components/ui/SectionHeading';

export interface BestSellersSectionProps {
  products: ShopifyProduct[];
}

export function BestSellersSection({ products }: BestSellersSectionProps) {
  return (
    <section
      aria-labelledby="bestsellers-heading"
      className="py-16 md:py-24 lg:py-28 bg-[#FAF8F3] border-t border-[#E5DDD0]"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div id="bestsellers-heading">
          <SectionHeading
            eyebrow="Most Coveted"
            title="Best Sellers"
            linkLabel="Shop All Best Sellers"
            linkHref="/collections/all"
          />
        </div>

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-7">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
