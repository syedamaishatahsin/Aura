export type CurrencyCode = 'USD' | 'GBP' | 'EUR' | 'CAD' | 'AUD';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  country: string;
  rateFromUsd: number;
}

export interface MoneyV2 {
  amount: string;
  currencyCode: CurrencyCode;
}

export type MetalOption =
  | '18k Gold Vermeil'
  | '14k Solid Gold'
  | '925 Sterling Silver'
  | 'Rose Gold Vermeil';

export type CategorySlug =
  | 'earrings'
  | 'necklaces'
  | 'rings'
  | 'bracelets'
  | 'gifts'
  | 'new-in'
  | 'all';

export type OccasionTag = 'Everyday' | 'Evening' | 'Gifting' | 'Bridal';

export type VisualMotif =
  | 'sculpted-hoop'
  | 'pearl-drop'
  | 'huggie-pave'
  | 'bar-stud'
  | 'herringbone-chain'
  | 'locket-pendant'
  | 'pearl-choker'
  | 'fine-cable'
  | 'signet-ring'
  | 'dome-band'
  | 'solitaire-ring'
  | 'twisted-band'
  | 'cuff-bracelet'
  | 'tennis-bracelet'
  | 'chain-bracelet'
  | 'bangle-minimal';

export interface ProductMediaAsset {
  id: string;
  altText: string;
  motif: VisualMotif;
  view: 'studio' | 'editorial' | 'detail';
  metalTone: MetalOption;
}

export interface ProductVariant {
  id: string;
  title: string;
  metal: MetalOption;
  size?: string;
  availableForSale: boolean;
  price: MoneyV2;
  sku: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verifiedBuyer: boolean;
  metalPurchased: MetalOption;
}

export interface ShopifyProduct {
  id: string;
  handle: string;
  title: string;
  subtitle: string;
  description: string;
  category: Exclude<CategorySlug, 'all' | 'new-in' | 'gifts'>;
  occasions: OccasionTag[];
  badge?: 'Bestseller' | 'New' | 'Limited Edition';
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isGiftFavorite?: boolean;
  materials: string[];
  dimensions: string;
  careInstructions: string;
  priceRange: {
    minVariantPrice: MoneyV2;
    maxVariantPrice: MoneyV2;
  };
  images: ProductMediaAsset[];
  variants: ProductVariant[];
  completeTheLookIds: string[];
  reviews: ReviewItem[];
}

export interface ShopifyCollection {
  id: string;
  handle: CategorySlug;
  title: string;
  description: string;
  eyebrow: string;
}

export interface CartLineItem {
  id: string;
  productId: string;
  productHandle: string;
  productTitle: string;
  variantId: string;
  variantTitle: string;
  metal: MetalOption;
  size?: string;
  unitPriceUsd: number;
  quantity: number;
  motif: VisualMotif;
}

export interface CustomerOrder {
  id: string;
  orderNumber: string;
  date: string;
  status: 'Delivered' | 'In Transit' | 'Preparing Shipment';
  totalUsd: number;
  itemsSummary: string;
}

export interface CustomerProfile {
  firstName: string;
  lastName: string;
  email: string;
  orders: CustomerOrder[];
}

export interface AnnouncementMessage {
  id: string;
  text: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface CategoryCardContent {
  id: string;
  slug: Exclude<CategorySlug, 'all' | 'new-in' | 'gifts'>;
  title: string;
  subtitle: string;
  motif: VisualMotif;
  altText: string;
}

export interface GalleryPost {
  id: string;
  caption: string;
  altText: string;
  motif: VisualMotif;
  metalTone: MetalOption;
  featuredProductHandle: string;
  featuredProductTitle: string;
}

export interface SanitySiteContent {
  announcements: AnnouncementMessage[];
  hero: {
    eyebrow: string;
    headline: string;
    supportingCopy: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    imageAlt: string;
  };
  categories: CategoryCardContent[];
  brandStory: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    pillars: Array<{ title: string; detail: string }>;
    ctaLabel: string;
    ctaHref: string;
    imageAlt: string;
  };
  gallery: {
    eyebrow: string;
    headline: string;
    handle: string;
    handleHref: string;
    posts: GalleryPost[];
  };
  newsletter: {
    eyebrow: string;
    headline: string;
    description: string;
    incentive: string;
    consentLabel: string;
  };
}
