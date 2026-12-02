import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MapPin, Phone, Send, User, Utensils, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BRAND_CONFIG } from '../data/brandConfig';

export function CheckoutModal() {
  const { cartItems, subtotal, isCheckoutOpen, setIsCheckoutOpen, clearCart } =
    useCart();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
    paymentMethod: 'COD' as 'COD' | 'UPI',
  });
  const [dispatched, setDispatched] = useState(false);

  const buildWhatsAppMessage = () => {
    let text = `*NEW ORDER // ${BRAND_CONFIG.brandName} LUCKNOW*\n\n`;
    text += `*Customer:* ${form.name || 'Food Lover'}\n`;
    text += `*Contact:* ${form.phone}\n`;
    text += `*Delivery Address:* ${form.address}\n`;
    if (form.notes.trim()) {
      text += `*Kitchen Note:* ${form.notes}\n`;
    }
    text += `\n*ORDER ITEMS:*\n`;
    cartItems.forEach((item, idx) => {
      const variantLabel = item.selectedVariant ? ` - ${item.selectedVariant}` : '';
      text += `${idx + 1}. ${item.quantity}× ${item.name} (${item.selectedPortion} Portion${variantLabel}) - ₹${
        item.unitPrice * item.quantity
      }\n`;
    });
    text += `\n*SUBTOTAL:* ₹${subtotal}\n`;
    text += `*PAYMENT:* ${
      form.paymentMethod === 'COD' ? 'Cash on Delivery' : 'UPI / QR on Delivery'
    }\n`;
    text += `*Timestamp:* ${new Date().toLocaleString('en-IN')}`;
    return encodeURIComponent(text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) return;
    const url = `${BRAND_CONFIG.whatsappUrl}?text=${buildWhatsAppMessage()}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setDispatched(true);
  };

  const handleDone = () => {
    clearCart();
    setDispatched(false);
    setIsCheckoutOpen(false);
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCheckoutOpen(false)}
          className="fixed inset-0 z-[98] flex items-end justify-center bg-black/80 p-0 backdrop-blur-lg sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-modal-title"
            className="glass-panel max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/15 bg-[#0A0A0E]/98 sm:rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <div className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#315BFF]">
                  DIRECT KITCHEN DISPATCH
                </div>
                <h3
                  id="checkout-modal-title"
                  className="font-editorial text-3xl font-medium text-white"
                >
                  Order Checkout
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCheckoutOpen(false)}
                aria-label="Close checkout"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F3EBDD] transition hover:border-[#315BFF] hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {dispatched ? (
              <div className="flex flex-col items-center px-6 py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#315BFF]/50 bg-[#172C91]/35 text-[#315BFF]">
                  <CheckCircle2 size={34} />
                </div>
                <h4 className="mt-5 font-editorial text-3xl text-white">
                  Order Sent via WhatsApp
                </h4>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#F3EBDD]/70">
                  Your order summary has been formatted and routed to{' '}
                  {BRAND_CONFIG.kitchenName} at Power House Chauraha, LDA
                  Colony. Our chefs will confirm prep time and rider dispatch.
                </p>
                <button
                  type="button"
                  onClick={handleDone}
                  className="mt-7 rounded-full border border-[#315BFF] bg-[#172C91] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#315BFF]"
                >
                  Done • Back to Menu
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-7">
                <div className="flex items-start gap-3 rounded-2xl border border-[#315BFF]/30 bg-[#172C91]/20 p-3.5 text-xs leading-relaxed text-[#F3EBDD]/85">
                  <Utensils size={16} className="mt-0.5 shrink-0 text-[#315BFF]" />
                  <div>
                    <strong className="text-white">Kitchen Location:</strong>{' '}
                    {BRAND_CONFIG.address}. Delivery across Lucknow at verified
                    menu prices.
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#F3EBDD]/80">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User
                        size={15}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#315BFF]"
                      />
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="e.g. Rohit Verma"
                        className="w-full rounded-xl border border-white/15 bg-[#050507] py-2.5 pl-10 pr-3 text-sm text-white placeholder-[#F3EBDD]/35 outline-none focus:border-[#315BFF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#F3EBDD]/80">
                      Phone Number (WhatsApp) *
                    </label>
                    <div className="relative">
                      <Phone
                        size={15}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#315BFF]"
                      />
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm((s) => ({ ...s, phone: e.target.value }))
                        }
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-white/15 bg-[#050507] py-2.5 pl-10 pr-3 text-sm text-white placeholder-[#F3EBDD]/35 outline-none focus:border-[#315BFF]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#F3EBDD]/80">
                    Delivery Address in Lucknow *
                  </label>
                  <div className="relative">
                    <MapPin
                      size={15}
                      className="pointer-events-none absolute left-3.5 top-3.5 text-[#315BFF]"
                    />
                    <textarea
                      required
                      rows={2}
                      value={form.address}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, address: e.target.value }))
                      }
                      placeholder="House / Flat No., Landmark, Sector / Locality in Lucknow (e.g. LDA Colony, Sector G)"
                      className="w-full resize-none rounded-xl border border-white/15 bg-[#050507] py-2.5 pl-10 pr-3 text-sm text-white placeholder-[#F3EBDD]/35 outline-none focus:border-[#315BFF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#F3EBDD]/80">
                    Kitchen Note (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.notes}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, notes: e.target.value }))
                    }
                    placeholder="e.g. Extra spicy chutney, well-charred roll paratha"
                    className="w-full rounded-xl border border-white/15 bg-[#050507] px-3.5 py-2.5 text-sm text-white placeholder-[#F3EBDD]/35 outline-none focus:border-[#315BFF]"
                  />
                </div>

                <div>
                  <div className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#F3EBDD]/80">
                    Payment Method Upon Delivery
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold transition ${
                        form.paymentMethod === 'COD'
                          ? 'border-[#315BFF] bg-[#172C91]/45 text-white'
                          : 'border-white/15 bg-white/[0.03] text-[#F3EBDD]/75'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="COD"
                        checked={form.paymentMethod === 'COD'}
                        onChange={() =>
                          setForm((s) => ({ ...s, paymentMethod: 'COD' }))
                        }
                        className="accent-[#315BFF]"
                      />
                      <span>Cash on Delivery</span>
                    </label>
                    <label
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold transition ${
                        form.paymentMethod === 'UPI'
                          ? 'border-[#315BFF] bg-[#172C91]/45 text-white'
                          : 'border-white/15 bg-white/[0.03] text-[#F3EBDD]/75'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="UPI"
                        checked={form.paymentMethod === 'UPI'}
                        onChange={() =>
                          setForm((s) => ({ ...s, paymentMethod: 'UPI' }))
                        }
                        className="accent-[#315BFF]"
                      />
                      <span>UPI / QR on Delivery</span>
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#050507] px-5 py-4">
                  <div>
                    <div className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#F3EBDD]/60">
                      Total Order Amount
                    </div>
                    <div className="mt-0.5 text-xs text-[#F3EBDD]/50">
                      {cartItems.length} distinct{' '}
                      {cartItems.length === 1 ? 'dish' : 'dishes'} • Verified
                      menu pricing
                    </div>
                  </div>
                  <div className="font-editorial text-3xl font-semibold text-white">
                    ₹{subtotal}
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#315BFF]/80 bg-[#172C91] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_10px_30px_rgba(23,44,145,0.5)] transition hover:bg-[#315BFF]"
                >
                  <Send size={15} />
                  <span>Submit Order via Official WhatsApp</span>
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
