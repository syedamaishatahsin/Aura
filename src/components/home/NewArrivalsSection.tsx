import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ShopifyProduct } from '@/src/types/commerce';
import { ProductCard } from '@/src/components/product/ProductCard';
import { SectionHeading } from '@/src/components/ui/SectionHeading';

export interface NewArrivalsSectionProps {
  products: ShopifyProduct[];
}

export function NewArrivalsSection({ products }: NewArrivalsSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = el.clientWidth * 0.75;
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-labelledby="new-arrivals-heading"
      className="py-16 md:py-24 lg:py-28 bg-[#F0EAE0] border-t border-[#E5DDD0]"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div id="new-arrivals-heading">
          <SectionHeading
            eyebrow="Just Arrived"
            title="New Arrivals"
            linkLabel="Explore New In"
            linkHref="/collections/new-in"
          />
        </div>

        <div className="flex items-center justify-end gap-2 mb-5">
          <button
            type="button"
            onClick={() => scrollByAmount('prev')}
            aria-label="Scroll new arrivals left"
            className="w-10 h-10 border border-[#292725] bg-[#FAF8F3] text-[#292725] flex items-center justify-center hover:bg-[#292725] hover:text-[#FAF8F3] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('next')}
            aria-label="Scroll new arrivals right"
            className="w-10 h-10 border border-[#292725] bg-[#FAF8F3] text-[#292725] flex items-center justify-center hover:bg-[#292725] hover:text-[#FAF8F3] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 md:gap-7 overflow-x-auto pb-2 snap-x snap-mandatory atelier-scroll"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[74vw] sm:w-[44vw] lg:w-[calc((100%-84px)/4)] shrink-0 snap-start"
            >
              <ProductCard product={product} showNewBadgeOnly />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
