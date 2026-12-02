import { useEffect, useRef } from 'react';
import { Clock, Flame, MapPin, ShieldCheck, Utensils } from 'lucide-react';
import { ABOUT_CONTENT, BRAND_CONFIG } from '../data/brandConfig';
import { gsap, prefersReducedMotion } from '../lib/gsap';

const PILLAR_ICONS = [Flame, Utensils, ShieldCheck, Clock];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { scale: 1.08, y: -15 },
          {
            scale: 1,
            y: 15,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.from('.pillar-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.pillars-grid',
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
      className="relative overflow-hidden bg-[#050505] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Asymmetric Story & Layered Photography */}
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#315BFF]">
                {ABOUT_CONTENT.badge}
              </span>
              <span className="h-[1px] w-12 bg-white/25" />
            </div>

            <h2 className="font-editorial text-4xl font-medium leading-[0.92] text-[#F3EBDD] sm:text-6xl">
              GOOD FOOD. <br />
              <span className="italic font-normal text-white">
                NO BORING BITES.
              </span>
            </h2>

            <p className="mt-5 font-editorial text-xl italic text-[#F3EBDD]/85 sm:text-2xl">
              {ABOUT_CONTENT.subheading}
            </p>

            <div className="mt-7 space-y-4 text-sm leading-relaxed text-[#F3EBDD]/68 sm:text-[0.96rem]">
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Glass Location & Hours */}
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="glass-panel flex items-start gap-3.5 rounded-2xl p-4">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#315BFF]" />
                <div>
                  <div className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[#315BFF]">
                    Lucknow Kitchen
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-[#F3EBDD]/85">
                    {BRAND_CONFIG.address}
                  </div>
                </div>
              </div>

              <div className="glass-panel flex items-start gap-3.5 rounded-2xl p-4">
                <Clock size={17} className="mt-0.5 shrink-0 text-[#315BFF]" />
                <div>
                  <div className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[#315BFF]">
                    Cooking Hours
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#F3EBDD]/85">
                    {BRAND_CONFIG.openingHours}
                  </div>
                  <div className="mt-0.5 text-[0.7rem] text-[#F3EBDD]/50">
                    Freshly prepared to order all 7 days
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Layered Image + Kitchen Metrics */}
          <div className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0C0C0E]">
              <div className="h-[340px] w-full overflow-hidden sm:h-[400px]">
                <img
                  ref={photoRef}
                  src="./images/food/hero-roll.jpg"
                  alt="Hand-tossed flaky kathi roll from Bawaal Food Lucknow"
                  loading="lazy"
                  className="h-full w-full object-cover brightness-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/25 to-transparent" />

              {/* Secondary Framed Inset */}
              <div className="absolute right-4 top-4 h-24 w-24 overflow-hidden rounded-xl border border-white/25 bg-[#050505] shadow-2xl sm:h-28 sm:w-28">
                <img
                  src="./images/food/gallery-dumplings.jpg"
                  alt="Steaming bamboo dumplings"
                  loading="lazy"
                  className="h-full w-full object-cover brightness-105"
                />
              </div>

              {/* Glass Metrics Panel */}
              <div className="glass-panel relative z-10 mx-4 -mt-20 mb-4 rounded-2xl p-5 sm:mx-6 sm:mb-6 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[#315BFF]">
                    GENUINE KITCHEN METRICS
                  </span>
                  <span className="font-mono text-[0.62rem] text-[#F3EBDD]/50">
                    LKO / 2026
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {ABOUT_CONTENT.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="border-t border-white/10 pt-3"
                    >
                      <div className="font-editorial text-2xl font-semibold text-white sm:text-3xl">
                        {stat.value}
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#F3EBDD]/85">
                        {stat.label}
                      </div>
                      <div className="text-[0.68rem] text-[#F3EBDD]/50">
                        {stat.note}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Kitchen Craft Pillars */}
        <div className="pillars-grid mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_CONTENT.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={pillar.id}
                className="editorial-card pillar-reveal rounded-2xl p-6"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#315BFF]/40 bg-[#172C91]/25 text-[#315BFF]">
                  <Icon size={18} />
                </div>
                <h3 className="font-editorial text-xl font-medium tracking-wide text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#F3EBDD]/60 sm:text-sm">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
