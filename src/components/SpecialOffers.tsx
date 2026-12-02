import { useEffect, useRef } from 'react';
import { Check, Plus } from 'lucide-react';
import { COMBO_OFFERS } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { gsap, prefersReducedMotion } from '../lib/gsap';

export function SpecialOffers() {
  const { addToCart, cartItems } = useCart();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.combo-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.combos-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#08080A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#315BFF]">
                SPECIAL OFFERS &amp; VALUE COMBOS
              </span>
              <span className="h-[1px] w-12 bg-white/25" />
            </div>
            <h2 className="font-editorial text-4xl font-medium leading-[0.94] text-[#F3EBDD] sm:text-5xl lg:text-6xl">
              Curated{' '}
              <span className="italic font-normal text-white">Pairings.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#F3EBDD]/60">
            Verified kitchen pairings combining our flaky kathi parathas,
            bamboo momos, and high-flame wok mains at exclusive bundle prices.
          </p>
        </div>

        {/* 2x2 Editorial Cards */}
        <div className="combos-grid grid grid-cols-1 gap-7 lg:grid-cols-2">
          {COMBO_OFFERS.map((combo) => {
            const inCart = cartItems.some((item) => item.id === combo.id);
            const savings = combo.originalPrice - combo.price;

            return (
              <article
                key={combo.id}
                className="editorial-card combo-reveal group grid grid-cols-1 overflow-hidden rounded-2xl sm:grid-cols-12"
              >
                {/* Left Image */}
                <div className="relative min-h-[220px] overflow-hidden bg-[#111111] sm:col-span-5 sm:min-h-full">
                  <img
                    src={combo.image}
                    alt={combo.name}
                    loading="lazy"
                    className="h-full w-full object-cover brightness-105 transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F]/85 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#0C0C0F]/60" />

                  <div className="glass-pill absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-[#F3EBDD]">
                    {combo.badge}
                  </div>

                  <div className="glass-pill absolute bottom-3.5 left-3.5 rounded-full px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.14em] text-[#F3EBDD]">
                    {combo.serves}
                  </div>
                </div>

                {/* Right Content */}
                <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[#315BFF]">
                        {combo.tagline}
                      </span>
                      <span
                        className={
                          combo.type === 'veg'
                            ? 'diet-badge-veg'
                            : 'diet-badge-nonveg'
                        }
                      />
                    </div>

                    <h3 className="font-editorial text-2xl font-medium leading-snug text-white sm:text-[1.65rem]">
                      {combo.name}
                    </h3>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#F3EBDD]/65 sm:text-sm">
                      {combo.description}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-2 border border-white/15 bg-white/[0.02] px-3 py-1.5 text-[0.68rem] font-medium text-[#F3EBDD]/85">
                      <span>{combo.offerDays}</span>
                      <span className="text-[#315BFF]">•</span>
                      <span className="text-white">Save ₹{savings}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-editorial text-3xl font-semibold text-white">
                        ₹{combo.price}
                      </span>
                      <span className="text-sm text-[#F3EBDD]/40 line-through">
                        ₹{combo.originalPrice}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        addToCart(
                          {
                            id: combo.id,
                            name: combo.name,
                            category: 'combos',
                            categoryName: 'Combos',
                            type: combo.type,
                            price: combo.price,
                            image: combo.image,
                            description: combo.description,
                            pieces: combo.serves,
                          },
                          1
                        )
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-all ${
                        inCart
                          ? 'border border-[#315BFF] bg-[#315BFF]/20 text-white'
                          : 'border border-[#315BFF] bg-[#172C91] text-white hover:bg-[#315BFF]'
                      }`}
                    >
                      {inCart ? (
                        <>
                          <Check size={13} />
                          <span>In Bag</span>
                        </>
                      ) : (
                        <>
                          <Plus size={13} />
                          <span>Add Combo</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
