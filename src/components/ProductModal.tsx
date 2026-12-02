import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus, X } from 'lucide-react';
import { useCart, type CartProductInput } from '../context/CartContext';

interface ProductModalProps {
  dish: CartProductInput | null;
  onClose: () => void;
}

export function ProductModal({ dish, onClose }: ProductModalProps) {
  const { addToCart } = useCart();
  const [portion, setPortion] = useState<'Full' | 'Half'>('Full');
  const [variant, setVariant] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!dish) return;
    setPortion('Full');
    setVariant(dish.variants?.[0] ?? null);
    setQty(1);
    setAdded(false);
  }, [dish]);

  useEffect(() => {
    if (!dish) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dish, onClose]);

  const unitPrice =
    dish && portion === 'Half' && dish.halfPrice ? dish.halfPrice : dish?.price ?? 0;

  const handleConfirm = () => {
    if (!dish) return;
    addToCart(dish, qty, variant, portion);
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
      onClose();
    }, 550);
  };

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-end justify-center bg-black/80 p-0 backdrop-blur-lg sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            className="glass-panel relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-white/15 bg-[#0D0D10]/95 sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dish details"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:border-[#315BFF] hover:bg-[#315BFF]"
            >
              <X size={16} />
            </button>

            {/* Dish Photo */}
            <div className="relative h-60 w-full overflow-hidden bg-[#111111] sm:h-64">
              <img
                src={dish.image}
                alt={dish.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D10] via-transparent to-black/25" />
              <div className="absolute bottom-4 left-5 flex items-center gap-2.5">
                <span className="glass-pill rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white">
                  {dish.categoryName}
                </span>
                <span
                  className={
                    dish.type === 'veg' ? 'diet-badge-veg' : 'diet-badge-nonveg'
                  }
                />
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7">
              <h3
                id="product-modal-title"
                className="font-editorial text-3xl font-medium leading-tight text-white"
              >
                {dish.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F3EBDD]/70">
                {dish.description}
              </p>

              {/* Portion Selector */}
              {dish.halfPrice && (
                <div className="mt-6">
                  <div className="mb-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#315BFF]">
                    Select Portion
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPortion('Full')}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                        portion === 'Full'
                          ? 'border-[#315BFF] bg-[#172C91]/55 text-white'
                          : 'border-white/15 bg-white/[0.03] text-[#F3EBDD]/75 hover:border-white/30'
                      }`}
                    >
                      <span>Full</span>
                      <span className="font-editorial text-xl">₹{dish.price}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPortion('Half')}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                        portion === 'Half'
                          ? 'border-[#315BFF] bg-[#172C91]/55 text-white'
                          : 'border-white/15 bg-white/[0.03] text-[#F3EBDD]/75 hover:border-white/30'
                      }`}
                    >
                      <span>Half</span>
                      <span className="font-editorial text-xl">
                        ₹{dish.halfPrice}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* Preparation Variants */}
              {dish.variants && dish.variants.length > 0 && (
                <div className="mt-5">
                  <div className="mb-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#315BFF]">
                    Style / Preparation
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {dish.variants.map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setVariant(v)}
                        className={`rounded-xl border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                          variant === v
                            ? 'border-[#315BFF] bg-[#315BFF] text-white'
                            : 'border-white/15 bg-white/[0.03] text-[#F3EBDD]/80 hover:border-white/30'
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Confirm */}
              <div className="mt-7 flex items-center gap-4 border-t border-white/10 pt-5">
                <div className="flex items-center rounded-full border border-white/15 bg-white/[0.04]">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-3 text-[#F3EBDD] transition hover:text-[#315BFF]"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="min-w-[28px] text-center font-editorial text-xl font-semibold text-white">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-3 text-[#F3EBDD] transition hover:text-[#315BFF]"
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleConfirm}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#315BFF]/80 bg-[#172C91] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_8px_24px_rgba(23,44,145,0.45)] transition hover:bg-[#315BFF]"
                >
                  {added ? (
                    <>
                      <Check size={16} />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <Plus size={16} />
                      <span>Add to Bag • ₹{unitPrice * qty}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
