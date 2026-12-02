import { motion } from 'framer-motion';
import { Check, Plus, SlidersHorizontal } from 'lucide-react';
import type { MenuItem } from '../data/menuData';
import { useCart, type CartProductInput } from '../context/CartContext';

interface FoodCardProps {
  dish: MenuItem;
  onOpenDetails: (dish: CartProductInput) => void;
}

export function FoodCard({ dish, onOpenDetails }: FoodCardProps) {
  const { addToCart, cartItems } = useCart();
  const inCart = cartItems.some((item) => item.id === dish.id);
  const needsOptions = Boolean(dish.variants?.length || dish.halfPrice);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="editorial-card gsap-card group flex h-full flex-col justify-between overflow-hidden rounded-2xl"
    >
      {/* Bright, Sharp Dish Photograph */}
      <div
        onClick={() => onOpenDetails(dish)}
        className="relative h-56 w-full cursor-pointer overflow-hidden bg-[#111111]"
      >
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover brightness-105 transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-transparent to-black/20" />

        {/* Portion Label */}
        <div className="absolute left-3.5 top-3.5 rounded-full border border-white/25 bg-black/60 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.15em] text-[#F3EBDD]">
          {dish.pieces}
        </div>

        {/* Dietary Indicator */}
        <div className="absolute right-3.5 top-3.5">
          <span
            title={dish.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
            className={dish.isVeg ? 'diet-badge-veg' : 'diet-badge-nonveg'}
          />
        </div>
      </div>

      {/* Dish Copy */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[#315BFF]">
              {dish.categoryName}
            </span>
            {dish.featured && (
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[0.58rem] font-medium uppercase tracking-[0.14em] text-[#F3EBDD]/80">
                Signature
              </span>
            )}
          </div>

          <h3
            onClick={() => onOpenDetails(dish)}
            className="cursor-pointer font-editorial text-2xl font-medium leading-tight text-white transition-colors group-hover:text-[#F3EBDD]"
          >
            {dish.name}
          </h3>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#F3EBDD]/65 sm:text-[0.82rem]">
            {dish.description}
          </p>

          {dish.variants && dish.variants.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {dish.variants.map((variant) => (
                <span
                  key={variant}
                  className="rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.12em] text-[#F3EBDD]/80"
                >
                  {variant}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <div>
            <div className="font-editorial text-2xl font-semibold leading-none text-white">
              ₹{dish.price}
            </div>
            {dish.halfPrice ? (
              <div className="mt-1 text-[0.68rem] text-[#F3EBDD]/55">
                Half: ₹{dish.halfPrice}
              </div>
            ) : null}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() =>
              needsOptions ? onOpenDetails(dish) : addToCart(dish, 1)
            }
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] transition-all ${
              inCart
                ? 'border border-[#315BFF] bg-[#315BFF]/20 text-white'
                : 'border border-white/20 bg-white/[0.05] text-[#F3EBDD] hover:border-[#315BFF] hover:bg-[#172C91] hover:text-white'
            }`}
          >
            {inCart ? (
              <>
                <Check size={12} strokeWidth={2.5} />
                <span>Added</span>
              </>
            ) : needsOptions ? (
              <>
                <SlidersHorizontal size={11} />
                <span>Select</span>
              </>
            ) : (
              <>
                <Plus size={12} strokeWidth={2.5} />
                <span>Add</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
