import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { prefersReducedMotion } from '../lib/gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setProgress(100);
      onComplete();
      return;
    }

    const durationMs = 1950;
    const startTime = performance.now();
    let rafId = 0;
    let finishTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth easeOutQuart progression 0 -> 100
      const eased = 1 - Math.pow(1 - t, 3.2);
      const nextVal = Math.min(100, Math.round(eased * 100));
      setProgress(nextVal);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setIsExiting(true);
        finishTimer = window.setTimeout(() => {
          onComplete();
        }, 620);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
      animate={
        isExiting
          ? { y: '-100%', opacity: 0.96 }
          : { y: 0, opacity: 1 }
      }
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      aria-label="Loading Bawaal Food"
      role="status"
      className="fixed inset-0 z-[150] flex flex-col justify-between overflow-hidden bg-[#050505] px-6 py-8 text-[#F3EBDD] sm:px-10 sm:py-10"
    >
      {/* Subtle Cobalt Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#172C91]/25 blur-[140px]"
      />

      {/* Top Metadata Row */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between text-[0.65rem] font-medium uppercase tracking-[0.26em] text-[#F3EBDD]/55">
        <span>LUCKNOW EDITION</span>
        <span className="hidden sm:inline">LDA COLONY • 226012</span>
        <span>EST. 2026</span>
      </div>

      {/* Center: Shiny Brand Reveal */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-[1px] w-8 bg-white/25" />
          <span className="text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-[#315BFF]">
            BOLD FLAVOURS
          </span>
          <span className="h-[1px] w-8 bg-white/25" />
        </div>

        {/* Layered Brand Lockup: Ghost Base + Progressive Shiny Fill */}
        <div className="relative select-none">
          {/* Ghost / Unfilled Layer */}
          <div
            aria-hidden="true"
            className="font-editorial text-[clamp(3.2rem,10vw,7.6rem)] font-medium leading-[0.9] tracking-[-0.02em] text-[#F3EBDD]/15"
          >
            BAWAAL <span className="italic font-normal">FOOD</span>
          </div>

          {/* Progressive Shiny Filled Layer */}
          <div
            style={{
              clipPath: `inset(0 ${100 - progress}% 0 0)`,
            }}
            className="shiny-brand-text absolute inset-0 font-editorial text-[clamp(3.2rem,10vw,7.6rem)] font-medium leading-[0.9] tracking-[-0.02em] drop-shadow-[0_0_24px_rgba(49,91,255,0.28)]"
          >
            BAWAAL <span className="italic font-normal">FOOD</span>
          </div>
        </div>

        <p className="mt-5 font-editorial text-lg italic tracking-wide text-[#F3EBDD]/65 sm:text-xl">
          Unforgettable cravings loading&hellip;
        </p>
      </div>

      {/* Bottom: 0-100% Loading Counter & Progress Hairline */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="mb-3 flex items-end justify-between">
          <div className="flex items-center gap-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#F3EBDD]/75">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#315BFF]" />
            <span>LOADING</span>
          </div>

          <div className="font-mono text-2xl font-semibold tabular-nums tracking-tight text-white sm:text-4xl">
            {String(progress).padStart(2, '0')}
            <span className="ml-0.5 text-base font-normal text-[#315BFF] sm:text-xl">
              %
            </span>
          </div>
        </div>

        {/* Hairline Progress Track */}
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            style={{ width: `${progress}%` }}
            className="h-full rounded-full bg-gradient-to-r from-[#172C91] via-[#315BFF] to-white shadow-[0_0_14px_rgba(49,91,255,0.85)] transition-[width] duration-75 ease-out"
          />
        </div>
      </div>
    </motion.div>
  );
}
