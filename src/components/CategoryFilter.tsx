import { motion } from 'framer-motion';
import { ArrowUpDown, Search, X } from 'lucide-react';
import { CATEGORIES, type CategoryKey } from '../data/menuData';

export type CategoryFilterValue = 'all' | CategoryKey;
export type DietaryFilterValue = 'all' | 'veg' | 'non-veg';
export type SortOptionValue = 'default' | 'price-asc' | 'price-desc';

interface CategoryFilterProps {
  selectedCategory: CategoryFilterValue;
  onCategoryChange: (cat: CategoryFilterValue) => void;
  dietaryFilter: DietaryFilterValue;
  onDietaryChange: (diet: DietaryFilterValue) => void;
  sortBy: SortOptionValue;
  onSortChange: (sort: SortOptionValue) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchInputRef?: React.RefObject<HTMLInputElement>;
}

export function CategoryFilter({
  selectedCategory,
  onCategoryChange,
  dietaryFilter,
  onDietaryChange,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  searchInputRef,
}: CategoryFilterProps) {
  const categoryTabs: { id: CategoryFilterValue; label: string; count: number }[] = [
    { id: 'all', label: 'All Dishes', count: 57 },
    ...CATEGORIES.map((c) => ({
      id: c.id as CategoryFilterValue,
      label: c.name,
      count: c.dishCount,
    })),
  ];

  const dietaryTabs: { id: DietaryFilterValue; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'veg', label: 'Veg' },
    { id: 'non-veg', label: 'Non-Veg' },
  ];

  return (
    <div className="mb-10 rounded-2xl border border-white/10 bg-[#0C0C0F] p-4 shadow-xl sm:p-6">
      {/* Top Row: Search + Price Sort */}
      <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="relative md:col-span-9">
          <Search
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#F3EBDD]/45"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search 57 authentic recipes (e.g. Chicken Kathi Roll, Tandoori Momos, Hakka Noodles...)"
            aria-label="Search menu items"
            className="w-full rounded-xl border border-white/15 bg-[#070709] py-3.5 pl-11 pr-11 text-sm text-[#F3EBDD] placeholder-[#F3EBDD]/40 outline-none transition focus:border-[#315BFF]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-[#F3EBDD] hover:bg-[#315BFF]"
            >
              <X size={13} />
            </button>
          )}
        </div>

        <div className="relative md:col-span-3">
          <ArrowUpDown
            size={14}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#315BFF]"
          />
          <select
            aria-label="Sort dishes by price"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOptionValue)}
            className="h-full w-full appearance-none rounded-xl border border-white/15 bg-[#070709] py-3.5 pl-10 pr-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#F3EBDD] outline-none transition focus:border-[#315BFF]"
          >
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Bottom Row: Category Tabs & Dietary Filter */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Food categories"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:pb-0"
        >
          {categoryTabs.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(tab.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'text-white'
                    : 'border border-white/12 bg-white/[0.02] text-[#F3EBDD]/70 hover:border-white/30 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="menuCategoryPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-[#315BFF] bg-[#172C91]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[0.62rem] ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-white/[0.07] text-[#F3EBDD]/55'
                    }`}
                  >
                    {tab.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Dietary Filter */}
        <div
          role="group"
          aria-label="Dietary preference"
          className="inline-flex shrink-0 items-center self-start rounded-full border border-white/12 bg-[#070709] p-1 lg:self-auto"
        >
          {dietaryTabs.map((diet) => {
            const active = dietaryFilter === diet.id;
            return (
              <button
                key={diet.id}
                type="button"
                onClick={() => onDietaryChange(diet.id)}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.14em] transition-all ${
                  active
                    ? 'bg-[#315BFF] text-white'
                    : 'text-[#F3EBDD]/65 hover:text-white'
                }`}
              >
                {diet.id === 'veg' && <span className="diet-badge-veg" />}
                {diet.id === 'non-veg' && <span className="diet-badge-nonveg" />}
                <span>{diet.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
