import { useEffect, useState } from 'react';
import { getSiteContent } from '@/src/lib/sanity/client';
import { getBestSellers, getNewArrivals } from '@/src/lib/shopify/client';
import { buildOrganizationJsonLd } from '@/src/lib/utils/format';
import type { SanitySiteContent, ShopifyProduct } from '@/src/types/commerce';
import { HeroSection } from '@/src/components/home/HeroSection';
import { CategoryGridSection } from '@/src/components/home/CategoryGridSection';
import { BestSellersSection } from '@/src/components/home/BestSellersSection';
import { NewArrivalsSection } from '@/src/components/home/NewArrivalsSection';
import { BrandStorySection } from '@/src/components/home/BrandStorySection';
import { LifestyleGallerySection } from '@/src/components/home/LifestyleGallerySection';
import { NewsletterSection } from '@/src/components/home/NewsletterSection';

export function HomePage() {
  const [siteContent, setSiteContent] = useState<SanitySiteContent | null>(null);
  const [bestSellers, setBestSellers] = useState<ShopifyProduct[]>([]);
  const [newArrivals, setNewArrivals] = useState<ShopifyProduct[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([getSiteContent(), getBestSellers(), getNewArrivals()])
      .then(([cms, best, arrivals]) => {
        if (!active) return;
        setSiteContent(cms);
        setBestSellers(best);
        setNewArrivals(arrivals);
      })
      .catch(() => {
        if (active) setError('Unable to load the atelier storefront right now.');
      });
    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return (
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-24 text-center">
        <p className="font-display text-3xl text-[#292725] mb-3">Temporarily Unavailable</p>
        <p className="text-[14px] text-[#68625B]">{error}</p>
      </div>
    );
  }

  if (!siteContent) {
    return (
      <div aria-busy="true" aria-label="Loading storefront">
        <div className="w-full aspect-[4/5] lg:aspect-[16/9] max-h-[820px] bg-[#F0EAE0] animate-pulse" />
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-[#F0EAE0] animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://orlea-atelier.com';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildOrganizationJsonLd(origin)),
        }}
      />
      <HeroSection hero={siteContent.hero} />
      <CategoryGridSection categories={siteContent.categories} />
      <BestSellersSection products={bestSellers} />
      <NewArrivalsSection products={newArrivals} />
      <BrandStorySection story={siteContent.brandStory} />
      <LifestyleGallerySection gallery={siteContent.gallery} />
      <NewsletterSection newsletter={siteContent.newsletter} />
    </>
  );
}
