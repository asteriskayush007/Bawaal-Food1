import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MENU_ITEMS } from '../data/menuData';
import type { CartProductInput } from '../context/CartContext';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import {
  CategoryFilter,
  type CategoryFilterValue,
  type DietaryFilterValue,
  type SortOptionValue,
} from './CategoryFilter';
import { FoodCard } from './FoodCard';

interface MenuSectionProps {
  selectedCategory: CategoryFilterValue;
  onCategoryChange: (cat: CategoryFilterValue) => void;
  dietaryFilter: DietaryFilterValue;
  onDietaryChange: (diet: DietaryFilterValue) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchInputRef: React.RefObject<HTMLInputElement>;
  onOpenDishDetails: (dish: CartProductInput) => void;
}

export function MenuSection({
  selectedCategory,
  onCategoryChange,
  dietaryFilter,
  onDietaryChange,
  searchQuery,
  onSearchChange,
  searchInputRef,
  onOpenDishDetails,
}: MenuSectionProps) {
  const [sortBy, setSortBy] = useState<SortOptionValue>('default');
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MENU_ITEMS.filter((dish) => {
      const catMatch =
        selectedCategory === 'all' || dish.category === selectedCategory;
      const dietMatch =
        dietaryFilter === 'all' || dish.type === dietaryFilter;
      const searchMatch =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.categoryName.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q);
      return catMatch && dietMatch && searchMatch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, dietaryFilter, searchQuery, sortBy]);

  useEffect(() => {
    if (prefersReducedMotion() || !gridRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.gsap-card');
      if (!cards || cards.length === 0) return;

      gsap.fromTo(
        cards,
        { y: 26, scale: 0.97, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.55,
          stagger: { amount: 0.38, from: 'start' },
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [selectedCategory, dietaryFilter, sortBy]);

  const hasActiveFilter =
    selectedCategory !== 'all' ||
    dietaryFilter !== 'all' ||
    sortBy !== 'default' ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    onCategoryChange('all');
    onDietaryChange('all');
    setSortBy('default');
    onSearchChange('');
  };

  return (
    <section className="relative bg-[#050505] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={onCategoryChange}
          dietaryFilter={dietaryFilter}
          onDietaryChange={onDietaryChange}
          sortBy={sortBy}
          onSortChange={setSortBy}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          searchInputRef={searchInputRef}
        />

        {/* Result Count & Quick Summary */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-[#F3EBDD]/75">
            <span>
              Showing <strong className="text-white">{filteredDishes.length}</strong>{' '}
              {filteredDishes.length === 1 ? 'Dish' : 'Verified Dishes'}
            </span>
          </div>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium uppercase tracking-[0.16em] text-[#315BFF] underline underline-offset-4 transition hover:text-white"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Grid or Empty State */}
        {filteredDishes.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#0C0C0F] px-6 py-16 text-center">
            <h3 className="font-editorial text-3xl text-white">
              No Matching Dishes Found
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#F3EBDD]/60">
              We couldn&apos;t find anything matching &ldquo;{searchQuery}&rdquo;.
              Try searching for momos, kathi rolls, chilli chicken, or Hakka
              noodles.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-full border border-[#315BFF] bg-[#172C91] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#315BFF]"
            >
              Show All 57 Dishes
            </button>
          </div>
        ) : (
          <div
            ref={gridRef}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredDishes.map((dish) => (
                <motion.div
                  key={dish.id}
                  layout
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                >
                  <FoodCard dish={dish} onOpenDetails={onOpenDishDetails} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
