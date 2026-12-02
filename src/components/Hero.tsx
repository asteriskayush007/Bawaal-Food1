import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/menuData';
import { BRAND_CONFIG } from '../data/brandConfig';
import { gsap, prefersReducedMotion } from '../lib/gsap';

interface HeroProps {
  onExploreMenu: () => void;
  onDiscoverTaste: () => void;
  ready?: boolean;
}

const FLOATING_CUTOUTS: Record<string, string> = {
  rolls: './images/food/hero-roll-blend.png',
  momos: './images/food/hero-momo-blend.png',
  chinese: './images/food/hero-chicken-blend.png',
  noodles: './images/food/hero-noodles-blend.png',
};

export function Hero({
  onExploreMenu,
  onDiscoverTaste,
  ready = true,
}: HeroProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const visualGroupRef = useRef<HTMLDivElement>(null);
  const secondaryPlateRef = useRef<HTMLDivElement>(null);

  // Scroll-driven glassmorphism exclusively inside the Hero section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const reticleBlurPx = useTransform(scrollYProgress, [0, 0.7], [2, 20]);
  const reticleBgAlpha = useTransform(scrollYProgress, [0, 0.7], [0.02, 0.16]);
  const reticleBorderAlpha = useTransform(
    scrollYProgress,
    [0, 0.7],
    [0.32, 0.65]
  );
  const reticleBackdrop = useMotionTemplate`blur(${reticleBlurPx}px)`;
  const reticleBackground = useMotionTemplate`rgba(23, 44, 145, ${reticleBgAlpha})`;
  const reticleBorder = useMotionTemplate`rgba(243, 235, 221, ${reticleBorderAlpha})`;

  const heroOverlayOpacity = useTransform(scrollYProgress, [0, 0.85], [0, 0.55]);

  const activeSlide = HERO_SLIDES[slideIndex];
  const cutoutSrc = FLOATING_CUTOUTS[activeSlide.id] || activeSlide.image;

  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => {
      setSlideIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, 5800);
    return () => window.clearInterval(interval);
  }, [isPaused]);

  // GSAP initial staggered entrance + ScrollTrigger parallax
  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current || !ready) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      if (visualGroupRef.current) {
        gsap.to(visualGroupRef.current, {
          y: 54,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (secondaryPlateRef.current) {
        gsap.to(secondaryPlateRef.current, {
          y: -38,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050505] pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Subtle Cobalt Studio Depth Behind Food Only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[24%] h-[420px] w-[420px] rounded-full bg-[#172C91]/24 blur-[150px]"
      />

      {/* Scroll-driven frosted glass veil inside Hero only */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: heroOverlayOpacity }}
        className="pointer-events-none absolute inset-0 z-[5] bg-[#050505]/40 backdrop-blur-[10px]"
      />

      {/* Main Editorial Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* LEFT COLUMN */}
        <div className="flex flex-col items-start lg:col-span-6">
          <div className="hero-stagger mb-6 flex items-center gap-4">
            <span className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-[#F3EBDD]/75">
              {BRAND_CONFIG.heroEyebrow}
            </span>
            <span className="h-[1px] w-14 bg-[#F3EBDD]/35" />
          </div>

          <h1 className="hero-stagger font-editorial text-[clamp(3.4rem,7.2vw,6.4rem)] font-medium leading-[0.88] tracking-[-0.02em] text-[#F3EBDD]">
            <span className="block">FOOD THAT</span>
            <span className="block italic font-normal text-white">CREATES</span>
            <span className="block">
              BAWAAL
            </span>
          </h1>

          <p className="hero-stagger mt-5 font-editorial text-xl italic tracking-wide text-[#F3EBDD]/90 sm:text-2xl">
            {BRAND_CONFIG.heroTagline}
          </p>

          <div className="hero-stagger mt-3 min-h-[48px] max-w-md">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeSlide.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="text-sm leading-relaxed text-[#F3EBDD]/65 sm:text-[0.94rem]"
              >
                {activeSlide.description}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onExploreMenu}
              className="group inline-flex items-center gap-3 rounded-full border border-[#315BFF] bg-[#172C91] px-7 py-3 text-[0.74rem] font-medium uppercase tracking-[0.18em] text-white transition-all hover:bg-[#315BFF]"
            >
              <span>Explore Our Menu</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <button
              type="button"
              onClick={onDiscoverTaste}
              className="glass-pill group inline-flex items-center gap-3 rounded-full px-7 py-3 text-[0.74rem] font-medium uppercase tracking-[0.18em] text-[#F3EBDD] transition-all hover:border-white/55 hover:text-white"
            >
              <span>Discover The Taste</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Layered Food Photography + Scroll-Reactive Glass Reticle */}
        <div
          ref={visualGroupRef}
          className="relative flex min-h-[420px] items-center justify-center sm:min-h-[520px] lg:col-span-6"
        >
          {/* Secondary Layered Dish Photo */}
          <div
            ref={secondaryPlateRef}
            className="absolute -left-2 top-8 z-0 hidden h-52 w-40 overflow-hidden rounded-2xl border border-white/20 bg-[#0C0C0E] shadow-2xl sm:block md:h-60 md:w-48"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={`${activeSlide.id}-sec`}
                src={activeSlide.secondaryImage}
                alt={`${activeSlide.category} editorial detail`}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 0.95, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55 }}
                className="h-full w-full object-cover brightness-105"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent" />
            <div className="absolute bottom-2.5 left-3 right-3 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-[#F3EBDD]/90">
              {activeSlide.badge}
            </div>
          </div>

          {/* Primary Layered Stage */}
          <div className="relative z-10 flex h-[390px] w-full max-w-[490px] items-center justify-center sm:h-[470px]">
            <div className="absolute h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />

            {/* Floating Studio Food Cutout */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -12 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-20 w-[86%] sm:w-[92%]"
              >
                <motion.img
                  src={cutoutSrc}
                  alt={activeSlide.dishName}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="mx-auto max-h-[340px] w-auto object-contain drop-shadow-[0_32px_48px_rgba(0,0,0,0.9)] sm:max-h-[410px]"
                />
              </motion.div>
            </AnimatePresence>

            {/* Scroll-Driven Frosted Glass Wireframe Reticle */}
            <motion.div
              aria-hidden="true"
              style={{
                backdropFilter: reticleBackdrop,
                WebkitBackdropFilter: reticleBackdrop,
                backgroundColor: reticleBackground,
                borderColor: reticleBorder,
              }}
              className="pointer-events-none absolute left-1/2 top-1/2 z-30 flex h-[86%] w-[150px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-between rounded-2xl border p-3 sm:w-[175px]"
            >
              <div className="flex w-full items-center justify-between text-[0.58rem] font-medium uppercase tracking-[0.22em] text-[#F3EBDD]/75">
                <span>LKO</span>
                <span>226012</span>
              </div>

              <div className="relative flex h-9 w-9 items-center justify-center">
                <span className="absolute h-[1px] w-7 bg-white/80" />
                <span className="absolute h-7 w-[1px] bg-white/80" />
              </div>

              <div className="font-mono text-[0.64rem] tracking-[0.18em] text-[#F3EBDD]/85">
                {activeSlide.microCode}
              </div>
            </motion.div>

            {/* Split Editorial Micro-Captions */}
            <div className="pointer-events-none absolute right-0 top-[56%] z-30 hidden max-w-[225px] grid-cols-2 gap-3 border-t border-white/15 pt-2.5 text-[0.64rem] leading-snug text-[#F3EBDD]/75 sm:grid">
              <div className="border-r border-white/15 pr-2">
                {activeSlide.leftNote}
              </div>
              <div className="pl-1">{activeSlide.rightNote}</div>
            </div>
           
          </div>
        </div>
      </div>

     
    </section>
  );
}
