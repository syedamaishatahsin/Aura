import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { SanitySiteContent } from '@/src/types/commerce';
import { AtelierVisual } from '@/src/components/ui/AtelierVisual';
import { SectionHeading } from '@/src/components/ui/SectionHeading';

export interface LifestyleGallerySectionProps {
  gallery: SanitySiteContent['gallery'];
}

export function LifestyleGallerySection({ gallery }: LifestyleGallerySectionProps) {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-16 md:py-24 lg:py-28 bg-[#FAF8F3] border-t border-[#E5DDD0]"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div id="gallery-heading">
          <SectionHeading
            eyebrow={gallery.eyebrow}
            title={gallery.headline}
            linkLabel={gallery.handle}
            linkHref={gallery.handleHref}
          />
        </div>

        <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {gallery.posts.map((post) => (
            <li key={post.id}>
              <Link
                to={`/products/${post.featuredProductHandle}`}
                className="group relative block aspect-square bg-[#F0EAE0] border border-[#E5DDD0] overflow-hidden"
                aria-label={`${post.caption} — Shop ${post.featuredProductTitle}`}
              >
                <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                  <AtelierVisual
                    motif={post.motif}
                    metalTone={post.metalTone}
                    view="editorial"
                    altText={post.altText}
                  />
                </div>
                <div className="absolute inset-0 bg-[#292725]/0 group-hover:bg-[#292725]/35 transition-colors duration-200 flex items-end p-4">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#FAF8F3] w-full flex items-center justify-between gap-2">
                    <span className="text-[12px] tracking-wide truncate">
                      {post.featuredProductTitle}
                    </span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
