import { motion } from 'motion/react';
import type { SanitySiteContent } from '@/src/types/commerce';
import { AtelierVisual } from '@/src/components/ui/AtelierVisual';
import { Button } from '@/src/components/ui/Button';

export interface BrandStorySectionProps {
  story: SanitySiteContent['brandStory'];
}

export function BrandStorySection({ story }: BrandStorySectionProps) {
  return (
    <section
      aria-labelledby="brand-story-heading"
      className="py-16 md:py-24 lg:py-28 bg-[#FAF8F3] border-t border-[#E5DDD0]"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[380px] aspect-[4/5] lg:aspect-auto bg-[#F0EAE0] border border-[#E5DDD0] overflow-hidden">
              <AtelierVisual
                motif="atelier-story"
                altText={story.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center py-2"
          >
            <p className="eyebrow text-[#8A6D3B] mb-3">{story.eyebrow}</p>
            <h2
              id="brand-story-heading"
              className="font-display text-3xl md:text-5xl text-[#292725] leading-[1.12] text-balance mb-6"
            >
              {story.headline}
            </h2>

            <div className="space-y-4 text-[15px] md:text-[16px] leading-[1.7] text-[#68625B] mb-8">
              {story.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 py-6 border-y border-[#E5DDD0] mb-8">
              {story.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#292725] mb-1">
                    {pillar.title}
                  </dt>
                  <dd className="text-[13px] text-[#68625B] leading-snug">{pillar.detail}</dd>
                </div>
              ))}
            </dl>

            <div>
              <Button variant="secondary" href={story.ctaHref}>
                {story.ctaLabel}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
