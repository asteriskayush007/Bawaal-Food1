import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Plus } from 'lucide-react';
import {
  CATEGORIES,
  FEATURED_DISHES,
  MENU_ITEMS,
  type CategoryKey,
} from '../data/menuData';
import { useCart, type CartProductInput } from '../context/CartContext';
import { gsap, prefersReducedMotion } from '../lib/gsap';

interface FeaturedCollectionProps {
  onSelectCategory: (category: CategoryKey) => void;
  onOpenDishDetails: (dish: CartProductInput) => void;
  onViewAllMenu?: () => void;
}

export function FeaturedCollection({
  onSelectCategory,
  onOpenDishDetails,
  onViewAllMenu,
}: FeaturedCollectionProps) {
  const { addToCart, cartItems } = useCart();
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.corridor-reveal', {
        y: 40,
        scale: 0.97,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.corridor-grid',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.featured-dish-reveal', {
        y: 40,
        scale: 0.97,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.featured-dishes-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const resolveFullMenuDish = (featuredId: string): CartProductInput | null => {
    return MENU_ITEMS.find((item) => item.id === featuredId) || null;
  };

  return (
    <section
      ref={containerRef}
      className="relative border-t border-white/10 bg-[#070709] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#315BFF]">
                CURATED APPETITE
              </span>
              <span className="h-[1px] w-12 bg-white/25" />
            </div>
            <h2 className="font-editorial text-4xl font-medium leading-[0.94] text-[#F3EBDD] sm:text-5xl lg:text-6xl">
              Four Kitchen{' '}
              <span className="italic font-normal text-white">Corridors.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#F3EBDD]/65">
            Flaky tawa-tossed kathi rolls, bamboo-steamed momos, roaring
            iron-wok starters, and aromatic fried rice &amp; noodles.
          </p>
        </div>

        {/* Asymmetric 12-Col Rounded Corridor Cards (Bright Photography) */}
        <div className="corridor-grid grid grid-cols-1 gap-6 md:grid-cols-12">
          {CATEGORIES.map((cat, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <motion.button
                key={cat.id}
                type="button"
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onSelectCategory(cat.id)}
                className={`editorial-card corridor-reveal group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl p-6 text-left sm:p-8 ${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                }`}
              >
                {/* Bright, Vivid Food Photography with Targeted Bottom-Left Readability Scrim */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover brightness-105 contrast-105 transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#050505]/92 via-[#050505]/38 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#050505]/92 via-[#050505]/45 to-transparent" />
                </div>

                {/* Top Meta Row */}
                <div className="relative z-10 flex w-full items-center justify-between">
                  <span className="rounded-full border border-white/25 bg-black/55 px-3.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[#F3EBDD]">
                    0{idx + 1} / {cat.dishCount} Dishes
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white transition-all duration-300 group-hover:rotate-12 group-hover:border-[#315BFF] group-hover:bg-[#315BFF]">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                {/* Bottom Title & Tagline */}
                <div className="relative z-10 mt-16 max-w-md">
                  <div className="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-[#6E8BFF]">
                    {cat.headline}
                  </div>
                  <h3 className="mt-1 font-editorial text-4xl font-medium text-white drop-shadow-sm sm:text-[2.75rem]">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F3EBDD]/85">
                    {cat.tagline}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Signature Dishes Editorial Showcase */}
        <div className="mt-24">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#315BFF]">
                FEATURED SELECTION
              </div>
              <h3 className="font-editorial text-3xl font-medium text-[#F3EBDD] sm:text-5xl">
                Built For{' '}
                <span className="italic font-normal text-white">
                  Big Cravings.
                </span>
              </h3>
            </div>

            {onViewAllMenu && (
              <button
                type="button"
                onClick={onViewAllMenu}
                className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#F3EBDD] transition hover:text-[#315BFF]"
              >
                <span>View Full 57-Dish Menu</span>
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            )}
          </div>

          <div className="featured-dishes-grid grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_DISHES.map((dish, idx) => {
              const fullDish = resolveFullMenuDish(dish.id) || {
                ...dish,
                variants: undefined,
                hasVariants: false,
              };
              const inCart = cartItems.some((c) => c.id === dish.id);

              return (
                <motion.article
                  key={dish.id}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={`editorial-card featured-dish-reveal group flex flex-col justify-between overflow-hidden rounded-2xl ${
                    idx % 3 === 1 ? 'lg:translate-y-4' : ''
                  }`}
                >
                  {/* Large Bright Food Photograph */}
                  <div
                    onClick={() => onOpenDishDetails(fullDish)}
                    className="relative h-64 w-full cursor-pointer overflow-hidden bg-[#111111]"
                  >
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="h-full w-full object-cover brightness-105 transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-transparent to-black/20" />

                    <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                      <span className="rounded-full border border-white/25 bg-black/60 px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-[#F3EBDD]">
                        {dish.badge}
                      </span>
                      <span
                        title={
                          dish.type === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'
                        }
                        className={
                          dish.type === 'veg'
                            ? 'diet-badge-veg'
                            : 'diet-badge-nonveg'
                        }
                      />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#315BFF]">
                        {dish.categoryName}
                      </div>
                      <h4
                        onClick={() => onOpenDishDetails(fullDish)}
                        className="mt-1.5 cursor-pointer font-editorial text-2xl font-medium text-white transition-colors group-hover:text-[#F3EBDD]"
                      >
                        {dish.name}
                      </h4>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#F3EBDD]/65">
                        {dish.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                      <div className="flex items-baseline gap-2">
                        <span className="font-editorial text-2xl font-semibold text-white">
                          ₹{dish.price}
                        </span>
                        {dish.halfPrice ? (
                          <span className="text-xs text-[#F3EBDD]/50">
                            / Half ₹{dish.halfPrice}
                          </span>
                        ) : null}
                      </div>

                      <div className="flex items-center gap-2">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => onOpenDishDetails(fullDish)}
                          className="rounded-full border border-white/15 px-3.5 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#F3EBDD]/85 transition hover:border-white/45 hover:text-white"
                        >
                          Details
                        </motion.button>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() =>
                            fullDish.variants || fullDish.halfPrice
                              ? onOpenDishDetails(fullDish)
                              : addToCart(fullDish, 1)
                          }
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] transition-all ${
                            inCart
                              ? 'border border-[#315BFF] bg-[#315BFF]/20 text-white'
                              : 'border border-[#315BFF] bg-[#172C91] text-white hover:bg-[#315BFF]'
                          }`}
                        >
                          {inCart ? (
                            <>
                              <Check size={12} />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus size={12} />
                              <span>Order</span>
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
