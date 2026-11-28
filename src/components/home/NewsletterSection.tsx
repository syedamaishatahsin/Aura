import { useState } from 'react';
import { Check } from 'lucide-react';
import type { SanitySiteContent } from '@/src/types/commerce';
import { Button } from '@/src/components/ui/Button';

export interface NewsletterSectionProps {
  newsletter: SanitySiteContent['newsletter'];
}

export function NewsletterSection({ newsletter }: NewsletterSectionProps) {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    if (!consent) {
      setStatus('error');
      setFeedback('Please check the consent box to receive atelier notes.');
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), consent }),
      });
      const data = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) {
        setStatus('error');
        setFeedback(data.error ?? 'Unable to subscribe right now.');
        return;
      }
      setStatus('success');
      setFeedback(
        data.message ?? 'Welcome to ORLÉA. Enjoy 10% off your first order with code ATELIER10.'
      );
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Connection interrupted. Please try again in a moment.');
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="py-16 md:py-24 bg-[#F0EAE0] border-t border-[#E5DDD0]"
    >
      <div className="max-w-[720px] mx-auto px-5 md:px-10 text-center">
        <p className="eyebrow text-[#8A6D3B] mb-3">{newsletter.eyebrow}</p>
        <h2
          id="newsletter-heading"
          className="font-display text-3xl md:text-5xl text-[#292725] leading-[1.12] text-balance mb-4"
        >
          {newsletter.headline}
        </h2>
        <p className="text-[15px] text-[#68625B] leading-relaxed mb-8">
          {newsletter.description}
        </p>

        {status === 'success' ? (
          <div
            role="status"
            className="bg-[#FAF8F3] border border-[#C6A56B] p-6 text-[14px] text-[#292725] flex items-center justify-center gap-3"
          >
            <Check className="w-4 h-4 text-[#8A6D3B] shrink-0" />
            <span>{feedback}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 bg-[#FAF8F3] border border-[#E5DDD0] px-4 py-3.5 text-[14px] text-[#292725] placeholder:text-[#68625B]/75 focus:border-[#292725] focus:outline-none"
              />
              <Button type="submit" variant="primary" size="lg" disabled={status === 'loading'}>
                {status === 'loading' ? 'Joining...' : 'Subscribe'}
              </Button>
            </div>

            <label className="flex items-start gap-3 cursor-pointer justify-center sm:justify-start">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#292725] rounded-none cursor-pointer"
              />
              <span className="text-[12px] text-[#68625B] leading-snug">
                {newsletter.consentLabel}
              </span>
            </label>

            {status === 'error' && feedback && (
              <p role="alert" className="text-[13px] text-[#93000A]">
                {feedback}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
