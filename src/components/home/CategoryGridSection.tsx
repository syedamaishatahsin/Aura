import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { CategoryCardContent } from '@/src/types/commerce';
import { AtelierVisual } from '@/src/components/ui/AtelierVisual';
import { SectionHeading } from '@/src/components/ui/SectionHeading';

export interface CategoryGridSectionProps {
  categories: CategoryCardContent[];
}

export function CategoryGridSection({ categories }: CategoryGridSectionProps) {
  return (
    <section aria-labelledby="category-heading" className="py-16 md:py-24 lg:py-28 bg-[#FAF8F3]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div id="category-heading">
          <SectionHeading
            eyebrow="Curated Silhouettes"
            title="Shop by Category"
            linkLabel="View All Jewellery"
            linkHref="/collections/all"
          />
        </div>

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-7">
          {categories.map((cat, idx) => (
            <motion.li
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.32, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/collections/${cat.slug}`}
                className="group block border border-[#E5DDD0] bg-[#FAF8F3] hover:border-[#C6A56B] transition-colors"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#F0EAE0]">
                  <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                    <AtelierVisual motif={cat.motif} altText={cat.altText} />
                  </div>
                </div>
                <div className="p-4 md:p-5 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-2xl text-[#292725] group-hover:text-[#8A6D3B] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-[12px] text-[#68625B] mt-0.5 hidden sm:block">
                      {cat.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#292725] border-b border-[#C6A56B] pb-0.5 shrink-0">
                    <span>Shop</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
