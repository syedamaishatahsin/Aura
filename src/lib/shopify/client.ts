import { MOCK_COLLECTIONS, MOCK_PRODUCTS } from '@/src/lib/mock/catalog';
import type { CategorySlug, MetalOption, OccasionTag, ShopifyCollection, ShopifyProduct } from '@/src/types/commerce';

/**
 * Shopify Storefront API abstraction layer.
 * Reads from typed mock data until SHOPIFY_STORE_DOMAIN & SHOPIFY_STOREFRONT_TOKEN are configured.
 * Swapping to live GraphQL requires implementing shopifyFetch() inside this module only.
 */
export interface CollectionQueryOptions {
  category?: CategorySlug;
  metal?: MetalOption | 'All';
  occasion?: OccasionTag | 'All';
  maxPriceUsd?: number;
  sort?: 'featured' | 'price-asc' | 'price-desc' | 'newest';
}

export async function getCollections(): Promise<ShopifyCollection[]> {
  return MOCK_COLLECTIONS;
}

export async function getCollectionByHandle(handle: string): Promise<ShopifyCollection | undefined> {
  return MOCK_COLLECTIONS.find((col) => col.handle === handle);
}

export async function getProducts(options: CollectionQueryOptions = {}): Promise<ShopifyProduct[]> {
  let items = [...MOCK_PRODUCTS];

  if (options.category && options.category !== 'all') {
    if (options.category === 'new-in') {
      items = items.filter((p) => p.isNewArrival);
    } else if (options.category === 'gifts') {
      items = items.filter((p) => p.isGiftFavorite || p.occasions.includes('Gifting'));
    } else {
      items = items.filter((p) => p.category === options.category);
    }
  }

  if (options.metal && options.metal !== 'All') {
    items = items.filter((p) => p.variants.some((v) => v.metal === options.metal));
  }

  if (options.occasion && options.occasion !== 'All') {
    const occasion = options.occasion;
    items = items.filter((p) => p.occasions.includes(occasion));
  }

  if (typeof options.maxPriceUsd === 'number') {
    const cap = options.maxPriceUsd;
    items = items.filter((p) => parseFloat(p.priceRange.minVariantPrice.amount) <= cap);
  }

  switch (options.sort) {
    case 'price-asc':
      items.sort(
        (a, b) =>
          parseFloat(a.priceRange.minVariantPrice.amount) -
          parseFloat(b.priceRange.minVariantPrice.amount)
      );
      break;
    case 'price-desc':
      items.sort(
        (a, b) =>
          parseFloat(b.priceRange.minVariantPrice.amount) -
          parseFloat(a.priceRange.minVariantPrice.amount)
      );
      break;
    case 'newest':
      items.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
      break;
    default:
      items.sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)));
      break;
  }

  return items;
}

export async function getBestSellers(): Promise<ShopifyProduct[]> {
  return MOCK_PRODUCTS.filter((p) => p.isBestSeller);
}

export async function getNewArrivals(): Promise<ShopifyProduct[]> {
  return MOCK_PRODUCTS.filter((p) => p.isNewArrival);
}

export async function getProductByHandle(handle: string): Promise<ShopifyProduct | undefined> {
  return MOCK_PRODUCTS.find((p) => p.handle === handle);
}

export async function getProductsByIds(ids: string[]): Promise<ShopifyProduct[]> {
  return MOCK_PRODUCTS.filter((p) => ids.includes(p.id));
}

/**
 * Search abstraction structured so Algolia or Shopify Search & Discovery can be dropped in cleanly.
 */
export async function searchProducts(query: string): Promise<ShopifyProduct[]> {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  return MOCK_PRODUCTS.filter((product) => {
    const haystack = [
      product.title,
      product.subtitle,
      product.category,
      product.description,
      ...product.materials,
      ...product.occasions,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}
