import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/galleryData';
import { MENU_ITEMS } from '../data/menuData';
import type { CartProductInput } from '../context/CartContext';
import { gsap, prefersReducedMotion } from '../lib/gsap';

interface GalleryProps {
  onOpenDishDetails: (dish: CartProductInput) => void;
}

const GALLERY_CATS = ['All', 'Rolls', 'Momos', 'Chinese', 'Rice & Noodles'];

export function Gallery({ onOpenDishDetails }: GalleryProps) {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const gridRef = useRef<HTMLDivElement>(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (prefersReducedMotion() || !gridRef.current) return;

    const ctx = gsap.context(() => {
      const items = gridRef.current?.querySelectorAll('.gallery-card-reveal');
      if (!items || items.length === 0) return;

      gsap.fromTo(
        items,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const handleViewDish = (item: GalleryItem) => {
    if (!item.dishId) return;
    const found = MENU_ITEMS.find((m) => m.id === item.dishId);
    if (found) {
      setSelectedItem(null);
      onOpenDishDetails(found);
    }
  };

  return (
    <section className="relative bg-[#050505] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Category Filter Tabs */}
        <div className="no-scrollbar mb-10 flex items-center gap-2 overflow-x-auto border-b border-white/10 pb-5">
          {GALLERY_CATS.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-full px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-all ${
                  active
                    ? 'border border-[#315BFF] bg-[#172C91] text-white'
                    : 'border border-white/12 bg-white/[0.02] text-[#F3EBDD]/70 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Masonry Editorial Grid */}
        <div
          ref={gridRef}
          className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
        >
          {visibleItems.map((item) => {
            const heightClass =
              item.span === 'tall'
                ? 'h-[360px] sm:h-[420px]'
                : item.span === 'wide'
                ? 'h-[260px] sm:h-[300px]'
                : 'h-[300px] sm:h-[330px]';

            return (
              <figure
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`editorial-card gallery-card-reveal group relative break-inside-avoid cursor-pointer overflow-hidden rounded-2xl ${heightClass}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover brightness-105 transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/92 via-[#050505]/10 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span className="glass-pill rounded-full px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-[#F3EBDD]">
                    {item.category}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <Expand size={13} />
                  </span>
                </div>

                <figcaption className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-editorial text-2xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#F3EBDD]/70">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/88 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-3xl overflow-hidden rounded-lg border border-white/15"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close image preview"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition hover:border-[#315BFF] hover:bg-[#315BFF]"
              >
                <X size={16} />
              </button>

              <div className="max-h-[68vh] w-full overflow-hidden bg-[#050505]">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="h-full max-h-[68vh] w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div>
                  <div className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#315BFF]">
                    {selectedItem.category}
                  </div>
                  <h3 className="mt-1 font-editorial text-3xl font-medium text-white">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#F3EBDD]/68">
                    {selectedItem.caption}
                  </p>
                </div>

                {selectedItem.dishId && (
                  <button
                    type="button"
                    onClick={() => handleViewDish(selectedItem)}
                    className="shrink-0 rounded-full border border-[#315BFF] bg-[#172C91] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#315BFF]"
                  >
                    Order This Dish
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
