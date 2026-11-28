import type { CurrencyCode, CurrencyConfig, MetalOption, ShopifyProduct } from '@/src/types/commerce';

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', label: 'United States (USD $)', country: 'United States', rateFromUsd: 1 },
  GBP: { code: 'GBP', symbol: '£', label: 'United Kingdom (GBP £)', country: 'United Kingdom', rateFromUsd: 0.79 },
  EUR: { code: 'EUR', symbol: '€', label: 'European Union (EUR €)', country: 'France / EU', rateFromUsd: 0.92 },
  CAD: { code: 'CAD', symbol: 'CA$', label: 'Canada (CAD $)', country: 'Canada', rateFromUsd: 1.38 },
  AUD: { code: 'AUD', symbol: 'A$', label: 'Australia (AUD $)', country: 'Australia', rateFromUsd: 1.52 },
};

export const FREE_SHIPPING_THRESHOLD_USD = 150;

export function formatMoney(usdAmount: number | string, currency: CurrencyCode): string {
  const numericUsd = typeof usdAmount === 'string' ? parseFloat(usdAmount) : usdAmount;
  const config = CURRENCIES[currency];
  const converted = Math.round(numericUsd * config.rateFromUsd);
  return `${config.symbol}${converted.toLocaleString('en-US')}`;
}

export function getMetalSwatchStyle(metal: MetalOption): { background: string; label: string } {
  switch (metal) {
    case '18k Gold Vermeil':
      return {
        background: 'linear-gradient(135deg, #E5C88B 0%, #C6A56B 52%, #9F7E44 100%)',
        label: '18k Gold Vermeil',
      };
    case '14k Solid Gold':
      return {
        background: 'linear-gradient(135deg, #EBD39D 0%, #D1AF6F 55%, #A6864C 100%)',
        label: '14k Solid Gold',
      };
    case '925 Sterling Silver':
      return {
        background: 'linear-gradient(135deg, #F3F2EE 0%, #D3D0C9 52%, #A6A39C 100%)',
        label: '925 Sterling Silver',
      };
    case 'Rose Gold Vermeil':
      return {
        background: 'linear-gradient(135deg, #EAC2B4 0%, #CFA08F 52%, #A97969 100%)',
        label: 'Rose Gold Vermeil',
      };
  }
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function buildOrganizationJsonLd(origin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ORLÉA',
    url: origin,
    description:
      'Elegance in Every Detail. Timeless 18k gold vermeil, recycled 925 sterling silver, and solid 14k gold fine everyday jewellery.',
    sameAs: ['https://instagram.com/maisonorlea', 'https://pinterest.com/maisonorlea'],
  };
}

export function buildProductJsonLd(product: ShopifyProduct, currency: CurrencyCode, origin: string) {
  const minPrice = parseFloat(product.priceRange.minVariantPrice.amount);
  const config = CURRENCIES[currency];
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    sku: product.variants[0]?.sku ?? product.handle,
    brand: {
      '@type': 'Brand',
      name: 'ORLÉA',
    },
    url: `${origin}/products/${product.handle}`,
    offers: {
      '@type': 'Offer',
      priceCurrency: currency,
      price: Math.round(minPrice * config.rateFromUsd),
      availability: product.variants.some((v) => v.availableForSale)
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };
}
