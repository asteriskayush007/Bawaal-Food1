import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BRAND_CONFIG } from '../data/brandConfig';
import { gsap, prefersReducedMotion } from '../lib/gsap';

interface CartPageProps {
  onBrowseMenu: () => void;
}

export function CartPage({ onBrowseMenu }: CartPageProps) {
  const {
    cartItems,
    totalItemsCount,
    subtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
    setIsCheckoutOpen,
  } = useCart();

  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !listRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.cart-item-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, listRef);

    return () => ctx.revert();
  }, [cartItems.length]);

  return (
    <section className="relative bg-[#050505] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Back link */}
        <div className="mb-8">
          <button
            type="button"
            onClick={onBrowseMenu}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#F3EBDD]/70 transition hover:text-white"
          >
            <ArrowLeft size={14} />
            <span>Back to Our Menu</span>
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-[#0C0C0F] px-6 py-16 text-center shadow-2xl">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#315BFF]">
              <ShoppingBag size={34} strokeWidth={1.6} />
            </div>
            <h2 className="mt-6 font-editorial text-4xl font-medium text-white">
              Your Bag Is Waiting
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#F3EBDD]/65">
              No cravings selected yet. Explore our 57 verified Lucknow
              recipes—flaky charcoal kathi rolls, bamboo-steamed momos, and
              roaring wok mains.
            </p>
            <button
              type="button"
              onClick={onBrowseMenu}
              className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#315BFF] bg-[#172C91] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#315BFF]"
            >
              <span>Explore Our 57 Dishes</span>
              <ArrowRight size={15} />
            </button>
          </div>
        ) : (
          <div
            ref={listRef}
            className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
          >
            {/* Left 8 cols: Itemized Dish Cards */}
            <div className="space-y-4 lg:col-span-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#F3EBDD]/60">
                <span>Dishes In Your Bag ({totalItemsCount})</span>
                <span>Quantity &amp; Price</span>
              </div>

              {cartItems.map((item) => (
                <motion.div
                  key={item.cartItemId}
                  layout
                  className="editorial-card cart-item-reveal flex flex-col justify-between gap-5 rounded-2xl p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-24 shrink-0 rounded-xl object-cover brightness-105"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={
                            item.type === 'veg'
                              ? 'diet-badge-veg'
                              : 'diet-badge-nonveg'
                          }
                        />
                        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[#315BFF]">
                          {item.categoryName}
                        </span>
                      </div>
                      <h3 className="mt-1 font-editorial text-2xl font-medium text-white">
                        {item.name}
                      </h3>
                      <div className="mt-1 text-xs text-[#F3EBDD]/70">
                        {item.selectedPortion} Portion
                        {item.selectedVariant ? ` • ${item.selectedVariant}` : ''}
                      </div>
                      <div className="mt-0.5 text-[0.72rem] text-[#F3EBDD]/50">
                        Unit Price: ₹{item.unitPrice}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-6 border-t border-white/10 pt-3 sm:border-t-0 sm:pt-0">
                    <div className="flex items-center rounded-full border border-white/15 bg-[#070709]">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="px-3 py-2 text-[#F3EBDD] transition hover:text-[#315BFF]"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="min-w-[28px] text-center text-sm font-bold text-white">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="px-3 py-2 text-[#F3EBDD] transition hover:text-[#315BFF]"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <div className="font-editorial text-2xl font-semibold text-white">
                      ₹{item.unitPrice * item.quantity}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartItemId)}
                      aria-label={`Remove ${item.name}`}
                      className="rounded-full p-2 text-[#F3EBDD]/45 transition hover:bg-white/5 hover:text-red-400"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={onBrowseMenu}
                  className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3EBDD] transition hover:border-[#315BFF] hover:text-white"
                >
                  + Add More Dishes
                </button>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-medium uppercase tracking-[0.14em] text-[#F3EBDD]/50 underline underline-offset-4 transition hover:text-red-400"
                >
                  Clear Entire Bag
                </button>
              </div>
            </div>

            {/* Right 4 cols: Order Calculation & Checkout Summary */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 rounded-2xl border border-white/15 bg-[#0C0C0F] p-6 shadow-2xl sm:p-7">
                <div className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#315BFF]">
                  ORDER SUMMARY
                </div>
                <h2 className="mt-1 font-editorial text-3xl font-medium text-white">
                  Calculation
                </h2>

                <div className="mt-6 space-y-3 border-b border-white/10 pb-5 text-sm">
                  <div className="flex justify-between text-[#F3EBDD]/75">
                    <span>Total Items</span>
                    <span className="font-semibold text-white">
                      {totalItemsCount}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#F3EBDD]/75">
                    <span>Food Subtotal</span>
                    <span className="font-semibold text-white">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-emerald-400">
                    <span>Kitchen Packaging</span>
                    <span className="font-semibold">FREE</span>
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F3EBDD]">
                    Total Payable
                  </span>
                  <span className="font-editorial text-4xl font-semibold text-white">
                    ₹{subtotal}
                  </span>
                </div>

                <div className="mt-6 space-y-2.5 rounded-xl border border-white/10 bg-[#070709] p-4 text-xs leading-relaxed text-[#F3EBDD]/65">
                  <div className="flex items-center gap-2 font-semibold text-[#315BFF]">
                    <ShieldCheck size={15} />
                    <span>VERIFIED AUTHENTIC PRICES</span>
                  </div>
                  <p>
                    Prices calculated directly from {BRAND_CONFIG.brandName}
                    &apos;s verified menu. Delivery confirmation happens via
                    WhatsApp at checkout.
                  </p>
                  <div className="flex items-start gap-2 pt-1 text-[#F3EBDD]/80">
                    <MapPin size={13} className="mt-0.5 shrink-0 text-[#315BFF]" />
                    <span>{BRAND_CONFIG.address}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCheckoutOpen(true)}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#315BFF] bg-[#172C91] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#315BFF]"
                >
                  <span>Proceed to Order</span>
                  <ArrowRight size={15} />
                </button>

                <button
                  type="button"
                  onClick={onBrowseMenu}
                  className="mt-3 w-full rounded-full border border-white/15 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F3EBDD]/80 transition hover:border-white/40 hover:text-white"
                >
                  Continue Browsing Menu
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
