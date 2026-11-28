import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '@/src/store/useStore';
import { FREE_SHIPPING_THRESHOLD_USD, formatMoney } from '@/src/lib/utils/format';
import { AtelierVisual } from '@/src/components/ui/AtelierVisual';
import { Button } from '@/src/components/ui/Button';

export function CartDrawer() {
  const isOpen = useStore((s) => s.isCartOpen);
  const setOpen = useStore((s) => s.setCartOpen);
  const cartLines = useStore((s) => s.cartLines);
  const currency = useStore((s) => s.currency);
  const giftNote = useStore((s) => s.giftNote);
  const setGiftNote = useStore((s) => s.setGiftNote);
  const updateQuantity = useStore((s) => s.updateCartQuantity);
  const removeLine = useStore((s) => s.removeCartLine);
  const showToast = useStore((s) => s.showToast);

  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  const subtotalUsd = cartLines.reduce(
    (sum, item) => sum + item.unitPriceUsd * item.quantity,
    0
  );
  const totalCount = cartLines.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_USD - subtotalUsd);
  const progressPct = Math.min(100, (subtotalUsd / FREE_SHIPPING_THRESHOLD_USD) * 100);

  const handleCheckout = async () => {
    setCheckingOut(true);
    setCheckoutNotice(null);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lines: cartLines.map((l) => ({ merchandiseId: l.variantId, quantity: l.quantity })),
          note: giftNote,
        }),
      });
      const data = (await response.json()) as { checkoutUrl?: string; mode?: string; error?: string };
      if (!response.ok) {
        throw new Error(data.error ?? 'Unable to initialize checkout.');
      }
      setCheckoutNotice(
        `Shopify Hosted Checkout session prepared (${data.checkoutUrl}). Connect live SHOPIFY_STOREFRONT_TOKEN in .env to redirect customers directly.`
      );
      showToast('Shopify checkout session initialized.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Checkout unavailable');
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#292725]/35" />
        <Dialog.Content className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#FAF8F3] border-l border-[#E5DDD0] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#E5DDD0]">
            <div>
              <Dialog.Title className="font-display text-2xl text-[#292725]">
                Your Bag ({totalCount})
              </Dialog.Title>
              <Dialog.Description className="sr-only">
                Review selected items, adjust quantities, and proceed to Shopify hosted checkout.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Close shopping bag"
              className="p-2 text-[#292725] hover:text-[#8A6D3B] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </Dialog.Close>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="px-6 py-3.5 bg-[#F0EAE0] border-b border-[#E5DDD0]">
            <p className="text-[12px] text-[#292725] mb-2">
              {remainingForFreeShipping === 0 ? (
                <span>You have unlocked complimentary insured shipping.</span>
              ) : (
                <span>
                  Add <strong className="font-semibold tabular-nums">{formatMoney(remainingForFreeShipping, currency)}</strong> more for complimentary insured shipping.
                </span>
              )}
            </p>
            <div className="w-full h-[3px] bg-[#E5DDD0] overflow-hidden">
              <div
                className="h-full bg-[#8A6D3B] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-6 atelier-scroll">
            {cartLines.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <ShoppingBag className="w-8 h-8 text-[#8A6D3B] mb-4 stroke-[1.25]" />
                <p className="font-display text-2xl text-[#292725] mb-2">Your bag is empty</p>
                <p className="text-[14px] text-[#68625B] max-w-xs mb-6">
                  Explore our permanent collection of 18k gold vermeil and recycled sterling silver essentials.
                </p>
                <Button variant="primary" href="/collections/all" onClick={() => setOpen(false)}>
                  Explore Collection
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <ul className="divide-y divide-[#E5DDD0]">
                  {cartLines.map((line) => (
                    <li key={line.id} className="py-5 first:pt-0 flex gap-4">
                      <Link
                        to={`/products/${line.productHandle}`}
                        onClick={() => setOpen(false)}
                        className="w-20 h-24 shrink-0 bg-[#F0EAE0] border border-[#E5DDD0] block overflow-hidden"
                      >
                        <AtelierVisual
                          motif={line.motif}
                          metalTone={line.metal}
                          altText={line.productTitle}
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              to={`/products/${line.productHandle}`}
                              onClick={() => setOpen(false)}
                              className="font-display text-[18px] text-[#292725] hover:text-[#8A6D3B] block leading-tight"
                            >
                              {line.productTitle}
                            </Link>
                            <p className="text-[12px] text-[#68625B] mt-1">
                              {line.metal}
                              {line.size ? ` · Size ${line.size}` : ''}
                            </p>
                          </div>
                          <span className="text-[14px] font-medium text-[#292725] tabular-nums">
                            {formatMoney(line.unitPriceUsd * line.quantity, currency)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#E5DDD0]">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${line.productTitle}`}
                              onClick={() => updateQuantity(line.id, line.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center text-[#292725] hover:bg-[#F0EAE0] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-[13px] tabular-nums">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${line.productTitle}`}
                              onClick={() => updateQuantity(line.id, line.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center text-[#292725] hover:bg-[#F0EAE0] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${line.productTitle}`}
                            onClick={() => removeLine(line.id)}
                            className="text-[11px] uppercase tracking-[0.12em] text-[#68625B] hover:text-[#292725] inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Complimentary Gift Note */}
                <div className="pt-4 border-t border-[#E5DDD0]">
                  <label
                    htmlFor="cart-gift-note"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#68625B] mb-2"
                  >
                    Complimentary Gift Message (Optional)
                  </label>
                  <textarea
                    id="cart-gift-note"
                    rows={2}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Write a personal note to be printed on our embossed linen card..."
                    className="w-full bg-[#FAF8F3] border border-[#E5DDD0] px-3 py-2 text-[13px] text-[#292725] placeholder:text-[#68625B]/70 focus:border-[#292725] focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          {cartLines.length > 0 && (
            <div className="border-t border-[#E5DDD0] bg-[#F0EAE0]/65 px-6 py-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] uppercase tracking-[0.14em] text-[#68625B]">
                  Subtotal
                </span>
                <span className="font-display text-2xl text-[#292725] tabular-nums">
                  {formatMoney(subtotalUsd, currency)}
                </span>
              </div>
              <p className="text-[12px] text-[#68625B]">
                Taxes and shipping calculated at Shopify checkout. Includes signature linen gift box.
              </p>

              {checkoutNotice && (
                <div className="p-3 bg-[#FAF8F3] border border-[#C6A56B] text-[12px] text-[#292725] leading-relaxed">
                  {checkoutNotice}
                </div>
              )}

              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={handleCheckout}
                disabled={checkingOut}
              >
                <span>{checkingOut ? 'Preparing Checkout...' : 'Proceed to Checkout'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#68625B]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8A6D3B]" />
                <span>2-Year Atelier Warranty · Free 30-Day Returns</span>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
