import { AtelierVisual } from '@/src/components/ui/AtelierVisual';
import { Accordion } from '@/src/components/ui/Accordion';
import { Button } from '@/src/components/ui/Button';

const FAQ_ITEMS = [
  {
    id: 'faq-vermeil',
    title: 'What makes 18k gold vermeil different from standard plating?',
    content: (
      <p>
        Standard gold-plated jewellery often uses a thin flash layer over brass or copper. ORLÉA
        vermeil applies a substantial 2.5-micron layer of 18k recycled gold over a solid 925
        recycled sterling silver core—five times thicker than industry minimums and hypoallergenic.
      </p>
    ),
  },
  {
    id: 'faq-shipping',
    title: 'How quickly will my order ship?',
    content: (
      <p>
        Orders placed before 2:00 PM EST ship the same or next business day. Orders over $150
        qualify for complimentary insured delivery across the US, UK, Canada, EU, and Australia.
      </p>
    ),
  },
  {
    id: 'faq-returns',
    title: 'What is your return and warranty policy?',
    content: (
      <p>
        Unworn pieces in their original linen packaging may be returned or exchanged within 30 days
        at no cost. Every ORLÉA piece is also covered by a 2-year craftsmanship warranty.
      </p>
    ),
  },
  {
    id: 'faq-packaging',
    title: 'How are gifts packaged?',
    content: (
      <p>
        Every order arrives in our embossed ivory linen box with an untreated polishing cloth and
        suede travel pouch. You may add a complimentary printed gift note inside your bag.
      </p>
    ),
  },
];

export function OurStoryPage() {
  return (
    <div className="bg-[#FAF8F3]">
      <section className="bg-[#F0EAE0] border-b border-[#E5DDD0] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <p className="eyebrow text-[#8A6D3B] mb-3">Our Maison</p>
          <h1 className="font-display text-4xl md:text-6xl text-[#292725] max-w-3xl leading-[1.08] mb-5">
            Fine everyday jewellery designed with architectural restraint.
          </h1>
          <p className="text-[16px] text-[#68625B] max-w-2xl leading-relaxed">
            Founded on the belief that fine jewellery belongs to daily rituals—not locked away for
            rare occasions—ORLÉA pairs sculptural European minimalism with traceable precious metals.
          </p>
        </div>
      </section>

      {/* Craftsmanship Split */}
      <section id="sustainability" className="max-w-[1360px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="aspect-[4/5] bg-[#F0EAE0] border border-[#E5DDD0] h-full">
              <AtelierVisual
                motif="atelier-story"
                altText="ORLÉA studio bench craftsmanship with carved wax models and 18k gold vermeil cuffs"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="eyebrow text-[#8A6D3B]">Ethical Sourcing</p>
            <h2 className="font-display text-3xl md:text-5xl text-[#292725] leading-[1.12]">
              Recycled metals and traceable stones.
            </h2>
            <p className="text-[15px] text-[#68625B] leading-[1.75]">
              All of our 925 sterling silver and 14k solid gold is refined from certified 100%
              post-consumer recycled sources, dramatically reducing ecological impact without
              compromising purity or longevity.
            </p>
            <p className="text-[15px] text-[#68625B] leading-[1.75]">
              Our freshwater pearls are responsibly cultured in small batches, and our white
              sapphires are laboratory-grown for flawless clarity and full origin transparency.
            </p>
            <div className="pt-2">
              <Button variant="primary" href="/collections/all">
                Explore the Collection
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping & Returns Summary */}
      <section
        id="shipping"
        className="bg-[#F0EAE0] border-y border-[#E5DDD0] py-16 md:py-20"
      >
        <div
          id="returns"
          className="max-w-[1360px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="border-t border-[#292725] pt-5">
            <p className="eyebrow text-[#8A6D3B] mb-2">01. Delivery</p>
            <h3 className="font-display text-2xl text-[#292725] mb-2">Complimentary $150+</h3>
            <p className="text-[14px] text-[#68625B] leading-relaxed">
              Insured express courier delivery to the United States, United Kingdom, Canada,
              European Union, and Australia.
            </p>
          </div>
          <div className="border-t border-[#292725] pt-5">
            <p className="eyebrow text-[#8A6D3B] mb-2">02. Returns</p>
            <h3 className="font-display text-2xl text-[#292725] mb-2">30-Day Exchanges</h3>
            <p className="text-[14px] text-[#68625B] leading-relaxed">
              Easy complimentary returns and ring-size exchanges within 30 days of delivery.
            </p>
          </div>
          <div id="careers" className="border-t border-[#292725] pt-5">
            <p className="eyebrow text-[#8A6D3B] mb-2">03. Studio Careers</p>
            <h3 className="font-display text-2xl text-[#292725] mb-2">Join Our Atelier</h3>
            <p className="text-[14px] text-[#68625B] leading-relaxed">
              We welcome inquiries from bench jewellers, gemmologists, and visual storytellers at
              careers@orlea-atelier.com.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="max-w-[920px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <p className="eyebrow text-[#8A6D3B] mb-3">Client Care</p>
        <h2 className="font-display text-3xl md:text-5xl text-[#292725] mb-10">
          Frequently Asked Questions
        </h2>
        <Accordion items={FAQ_ITEMS} defaultValue="faq-vermeil" />
      </section>
    </div>
  );
}
