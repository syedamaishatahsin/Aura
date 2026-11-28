import { create } from 'zustand';
import type {
  CartLineItem,
  CurrencyCode,
  CustomerProfile,
  MetalOption,
  ShopifyProduct,
  VisualMotif,
} from '@/src/types/commerce';

const WISHLIST_STORAGE_KEY = 'orlea_guest_wishlist_v1';
const CONSENT_STORAGE_KEY = 'orlea_cookie_consent_v1';

function readInitialWishlist(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function persistWishlist(ids: string[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

function readInitialConsent(): 'accepted' | 'declined' | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'declined') return val;
    return null;
  } catch {
    return null;
  }
}

export interface ToastMessage {
  id: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface StoreState {
  // Cart (in-memory / Shopify Cart API state)
  cartLines: CartLineItem[];
  giftNote: string;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isRingGuideOpen: boolean;
  isMobileMenuOpen: boolean;
  announcementDismissed: boolean;
  currency: CurrencyCode;
  wishlistIds: string[];
  recentlyViewedHandles: string[];
  cookieConsent: 'accepted' | 'declined' | null;
  customer: CustomerProfile | null;
  toast: ToastMessage | null;

  // Actions
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setRingGuideOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  dismissAnnouncement: () => void;
  setCurrency: (currency: CurrencyCode) => void;
  setGiftNote: (note: string) => void;

  addToCart: (payload: {
    product: ShopifyProduct;
    variantId: string;
    variantTitle: string;
    metal: MetalOption;
    size?: string;
    unitPriceUsd: number;
    motif: VisualMotif;
    quantity?: number;
  }) => void;
  updateCartQuantity: (lineId: string, quantity: number) => void;
  removeCartLine: (lineId: string) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string, productTitle?: string) => void;
  recordProductView: (handle: string) => void;
  setCookieConsent: (status: 'accepted' | 'declined') => void;
  signInDemoCustomer: (email: string, firstName?: string, lastName?: string) => void;
  signOutCustomer: () => void;
  showToast: (message: string, actionLabel?: string, onAction?: () => void) => void;
  dismissToast: () => void;
}

export const useStore = create<StoreState>((set, get) => ({
  cartLines: [],
  giftNote: '',
  isCartOpen: false,
  isSearchOpen: false,
  isRingGuideOpen: false,
  isMobileMenuOpen: false,
  announcementDismissed: false,
  currency: 'USD',
  wishlistIds: readInitialWishlist(),
  recentlyViewedHandles: [],
  cookieConsent: readInitialConsent(),
  customer: null,
  toast: null,

  setCartOpen: (open) => set({ isCartOpen: open }),
  setSearchOpen: (open) => set({ isSearchOpen: open }),
  setRingGuideOpen: (open) => set({ isRingGuideOpen: open }),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  dismissAnnouncement: () => set({ announcementDismissed: true }),
  setCurrency: (currency) => set({ currency }),
  setGiftNote: (giftNote) => set({ giftNote }),

  addToCart: ({ product, variantId, variantTitle, metal, size, unitPriceUsd, motif, quantity = 1 }) => {
    const existing = get().cartLines.find((line) => line.variantId === variantId);
    let nextLines: CartLineItem[];
    if (existing) {
      nextLines = get().cartLines.map((line) =>
        line.variantId === variantId ? { ...line, quantity: line.quantity + quantity } : line
      );
    } else {
      nextLines = [
        ...get().cartLines,
        {
          id: `line_${variantId}_${Date.now()}`,
          productId: product.id,
          productHandle: product.handle,
          productTitle: product.title,
          variantId,
          variantTitle,
          metal,
          size,
          unitPriceUsd,
          quantity,
          motif,
        },
      ];
    }
    set({ cartLines: nextLines, isCartOpen: true });
  },

  updateCartQuantity: (lineId, quantity) => {
    if (quantity <= 0) {
      set({ cartLines: get().cartLines.filter((l) => l.id !== lineId) });
      return;
    }
    set({
      cartLines: get().cartLines.map((l) => (l.id === lineId ? { ...l, quantity } : l)),
    });
  },

  removeCartLine: (lineId) => {
    set({ cartLines: get().cartLines.filter((l) => l.id !== lineId) });
  },

  clearCart: () => set({ cartLines: [], giftNote: '' }),

  toggleWishlist: (productId, productTitle) => {
    const current = get().wishlistIds;
    const exists = current.includes(productId);
    const next = exists ? current.filter((id) => id !== productId) : [...current, productId];
    persistWishlist(next);
    set({ wishlistIds: next });
    if (productTitle) {
      get().showToast(
        exists ? `Removed ${productTitle} from Wishlist` : `Saved ${productTitle} to Wishlist`
      );
    }
  },

  recordProductView: (handle) => {
    const current = get().recentlyViewedHandles.filter((h) => h !== handle);
    set({ recentlyViewedHandles: [handle, ...current].slice(0, 6) });
  },

  setCookieConsent: (status) => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
      } catch {
        // Ignore storage error
      }
    }
    set({ cookieConsent: status });
  },

  signInDemoCustomer: (email, firstName = 'Claire', lastName = 'Beaumont') => {
    set({
      customer: {
        firstName,
        lastName,
        email,
        orders: [
          {
            id: 'ord-1042',
            orderNumber: '#ORL-1042',
            date: 'October 14, 2026',
            status: 'Delivered',
            totalUsd: 310,
            itemsSummary: 'Solène Sculpted Hoops (18k Gold Vermeil) · Céleste Oval Signet (Size 6)',
          },
          {
            id: 'ord-0987',
            orderNumber: '#ORL-0987',
            date: 'August 02, 2026',
            status: 'Delivered',
            totalUsd: 180,
            itemsSummary: 'Riviera Herringbone Chain (18k Gold Vermeil / 16")',
          },
        ],
      },
    });
  },

  signOutCustomer: () => set({ customer: null }),

  showToast: (message, actionLabel, onAction) => {
    const id = String(Date.now());
    set({ toast: { id, message, actionLabel, onAction } });
    setTimeout(() => {
      if (get().toast?.id === id) {
        set({ toast: null });
      }
    }, 3600);
  },

  dismissToast: () => set({ toast: null }),
}));
