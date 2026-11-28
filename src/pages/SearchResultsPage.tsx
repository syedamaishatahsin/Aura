import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { searchProducts } from '@/src/lib/shopify/client';
import type { ShopifyProduct } from '@/src/types/commerce';
import { ProductCard } from '@/src/components/product/ProductCard';
import { Button } from '@/src/components/ui/Button';

export function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const urlQuery = searchParams.get('q') ?? '';
  const [inputValue, setInputValue] = useState(urlQuery);
  const [results, setResults] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setInputValue(urlQuery);
    if (!urlQuery.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    searchProducts(urlQuery).then((items) => {
      setResults(items);
      setLoading(false);
    });
  }, [urlQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(inputValue.trim())}`);
  };

  return (
    <div className="bg-[#FAF8F3] min-h-[65vh]">
      <section className="bg-[#F0EAE0] border-b border-[#E5DDD0] py-14 md:py-20">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <p className="eyebrow text-[#8A6D3B] mb-3">Search Catalogue</p>
          <h1 className="font-display text-4xl md:text-6xl text-[#292725] mb-6">
            {urlQuery ? `Results for "${urlQuery}"` : 'Search ORLÉA'}
          </h1>

          <form onSubmit={handleSubmit} className="max-w-xl flex items-stretch gap-3">
            <div className="flex-1 flex items-center gap-3 bg-[#FAF8F3] border border-[#E5DDD0] px-4">
              <Search className="w-4 h-4 text-[#68625B]" aria-hidden="true" />
              <input
                type="search"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Search hoops, pearls, 14k gold..."
                aria-label="Search jewellery"
                className="w-full py-3 bg-transparent text-[14px] text-[#292725] focus:outline-none"
              />
            </div>
            <Button type="submit" variant="primary">
              Search
            </Button>
          </form>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-14">
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[4/5] bg-[#F0EAE0] animate-pulse" />
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="border border-[#E5DDD0] p-12 text-center max-w-lg mx-auto">
            <p className="font-display text-3xl text-[#292725] mb-3">
              {urlQuery ? 'No matching pieces found' : 'Enter a keyword to search'}
            </p>
            <p className="text-[14px] text-[#68625B] mb-6">
              Browse our permanent collection by silhouette or precious metal.
            </p>
            <Button variant="secondary" href="/collections/all">
              Shop All Jewellery
            </Button>
          </div>
        ) : (
          <>
            <p className="text-[13px] text-[#68625B] mb-6 tabular-nums">
              Showing {results.length} {results.length === 1 ? 'piece' : 'pieces'}
            </p>
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-7">
              {results.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
