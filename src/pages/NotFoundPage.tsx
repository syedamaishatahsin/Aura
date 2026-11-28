import { Button } from '@/src/components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="bg-[#FAF8F3] min-h-[65vh] flex items-center justify-center px-5 py-24">
      <div className="max-w-md text-center">
        <p className="eyebrow text-[#8A6D3B] mb-3">404</p>
        <h1 className="font-display text-5xl md:text-6xl text-[#292725] mb-4">
          Page Not Found
        </h1>
        <p className="text-[15px] text-[#68625B] leading-relaxed mb-8">
          The page you are looking for has moved or is no longer in our archive.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="primary" href="/">
            Return Home
          </Button>
          <Button variant="secondary" href="/collections/all">
            Shop Collection
          </Button>
        </div>
      </div>
    </div>
  );
}
