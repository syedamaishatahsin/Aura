import { motion } from 'motion/react';
import type { SanitySiteContent } from '@/src/types/commerce';
import { AtelierVisual } from '@/src/components/ui/AtelierVisual';
import { Button } from '@/src/components/ui/Button';

export interface HeroSectionProps {
  hero: SanitySiteContent['hero'];
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section
      aria-label="Featured collection"
      className="relative w-full overflow-hidden bg-[#F0EAE0] border-b border-[#E5DDD0]"
    >
      {/* Aspect container: 4:5 on mobile, 16:9 on desktop */}
      <div className="relative w-full aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/9] max-h-[820px]">
        <AtelierVisual
          motif="hero-campaign"
          altText={hero.imageAlt}
          className="w-full h-full object-cover"
        />

        {/* Soft contrast scrim on left third for guaranteed WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FAF8F3]/92 via-[#FAF8F3]/68 to-transparent lg:from-[#FAF8F3]/88 lg:via-[#FAF8F3]/45 lg:to-transparent"
        />

        <div className="absolute inset-0 flex items-center">
          <div className="w-full max-w-[1360px] mx-auto px-5 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
            >
              <p className="eyebrow text-[#8A6D3B] mb-4">{hero.eyebrow}</p>
              <h1 className="font-display text-[42px] sm:text-[56px] lg:text-[78px] leading-[1.03] text-[#292725] text-balance mb-5">
                {hero.headline}
              </h1>
              <p className="text-[15px] md:text-[17px] leading-[1.6] text-[#292725]/85 max-w-md mb-8">
                {hero.supportingCopy}
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <Button variant="primary" size="lg" href={hero.primaryCtaHref}>
                  {hero.primaryCtaLabel}
                </Button>
                <Button variant="secondary" size="lg" href={hero.secondaryCtaHref}>
                  {hero.secondaryCtaLabel}
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
