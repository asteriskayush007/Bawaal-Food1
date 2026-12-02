import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/brandConfig';
import { gsap, prefersReducedMotion } from '../lib/gsap';

const ENQUIRY_TOPICS = [
  'Order Support',
  'Party / Bulk Catering',
  'Takeaway Pickup',
  'Feedback',
];

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    topic: ENQUIRY_TOPICS[0],
    message: '',
  });
  const [dispatched, setDispatched] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const encoded = encodeURIComponent(
      `*${formState.topic} — ${BRAND_CONFIG.brandName}*\nName: ${formState.name}\nPhone: ${formState.phone}\nMessage: ${formState.message}`
    );
    window.open(
      `${BRAND_CONFIG.whatsappUrl}?text=${encoded}`,
      '_blank',
      'noopener,noreferrer'
    );
    setDispatched(true);
  };

  return (
    <section ref={sectionRef} className="relative bg-[#050505] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Quick-Action Strip */}
        <div className="contact-reveal mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <a
            href={`tel:${BRAND_CONFIG.phone}`}
            className="editorial-card group flex items-center justify-between rounded-2xl p-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#315BFF]/40 bg-[#172C91]/30 text-[#315BFF]">
                <Phone size={18} />
              </div>
              <div>
                <div className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#F3EBDD]/55">
                  Call Kitchen
                </div>
                <div className="mt-0.5 text-sm font-semibold text-white">
                  {BRAND_CONFIG.phone}
                </div>
              </div>
            </div>
            <ExternalLink
              size={14}
              className="text-[#F3EBDD]/40 transition group-hover:text-[#315BFF]"
            />
          </a>

          <a
            href={BRAND_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-card group flex items-center justify-between rounded-2xl p-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#315BFF]/40 bg-[#172C91]/30 text-[#315BFF]">
                <MessageCircle size={18} />
              </div>
              <div>
                <div className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#F3EBDD]/55">
                  WhatsApp Orders
                </div>
                <div className="mt-0.5 text-sm font-semibold text-white">
                  Instant Dispatch
                </div>
              </div>
            </div>
            <ExternalLink
              size={14}
              className="text-[#F3EBDD]/40 transition group-hover:text-[#315BFF]"
            />
          </a>

          <a
            href={BRAND_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-card group flex items-center justify-between rounded-2xl p-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#315BFF]/40 bg-[#172C91]/30 text-[#315BFF]">
                <MapPin size={18} />
              </div>
              <div>
                <div className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#F3EBDD]/55">
                  Directions
                </div>
                <div className="mt-0.5 text-sm font-semibold text-white">
                  LDA Colony, Lucknow
                </div>
              </div>
            </div>
            <ExternalLink
              size={14}
              className="text-[#F3EBDD]/40 transition group-hover:text-[#315BFF]"
            />
          </a>
        </div>

        {/* Main 12-Col Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Location & Details Card */}
          <div className="editorial-card contact-reveal flex flex-col justify-between rounded-2xl p-6 sm:p-9 lg:col-span-6">
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[#315BFF]">
                    VERIFIED OUTLET
                  </span>
                  <h3 className="mt-1 font-editorial text-3xl font-medium text-white">
                    {BRAND_CONFIG.kitchenName}
                  </h3>
                </div>
                <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                  Open Daily
                </span>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] text-[#315BFF]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[#315BFF]">
                      Address &amp; Landmark
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#F3EBDD]/85">
                      {BRAND_CONFIG.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] text-[#315BFF]">
                    <Clock size={18} />
                  </div>
                  <div>
                    <div className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[#315BFF]">
                      Operational Hours
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#F3EBDD]/90">
                      {BRAND_CONFIG.openingHours}
                    </p>
                    <p className="mt-0.5 text-xs text-[#F3EBDD]/55">
                      Open all 7 days for dine-in, takeaway, and Lucknow delivery
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] text-[#315BFF]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[#315BFF]">
                      Email Inquiries
                    </div>
                    <a
                      href={`mailto:${BRAND_CONFIG.email}`}
                      className="mt-1 inline-block text-sm text-[#F3EBDD]/90 transition hover:text-white"
                    >
                      {BRAND_CONFIG.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Visual Kitchen Location Preview */}
            <div className="mt-8 overflow-hidden rounded-xl border border-white/15 bg-[#070709]">
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src="./images/food/hero-chinese.jpg"
                  alt="Bawaal Food Lucknow Kitchen"
                  loading="lazy"
                  className="h-full w-full object-cover brightness-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/35 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#315BFF]">
                      POWER HOUSE CHAURAHA
                    </div>
                    <div className="text-xs font-medium text-white">
                      Opposite Shakuntalam Hotel, Sector G
                    </div>
                  </div>
                  <a
                    href={BRAND_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-full border border-[#315BFF] bg-[#172C91] px-4 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#315BFF]"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Direct Enquiry Form via WhatsApp */}
          <div className="contact-reveal rounded-2xl border border-white/12 bg-[#0C0C0F] p-6 shadow-2xl sm:p-9 lg:col-span-6">
            <div className="text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-[#315BFF]">
              DIRECT MESSAGE
            </div>
            <h3 className="mt-1 font-editorial text-3xl font-medium text-white">
              Send an{' '}
              <span className="italic font-normal text-[#F3EBDD]">
                Enquiry.
              </span>
            </h3>
            <p className="mt-2 text-sm text-[#F3EBDD]/65">
              Catering requests, bulk kathi roll boxes, or direct feedback—route
              your message directly to our Lucknow kitchen on WhatsApp.
            </p>

            {dispatched ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-10 flex flex-col items-center rounded-2xl border border-[#315BFF]/40 bg-[#172C91]/15 px-6 py-12 text-center"
              >
                <CheckCircle2 size={44} className="text-[#315BFF]" />
                <h4 className="mt-4 font-editorial text-3xl text-white">
                  Message Dispatched
                </h4>
                <p className="mt-2 max-w-sm text-sm text-[#F3EBDD]/75">
                  Thank you! Your enquiry has been formatted for our kitchen
                  team via official WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDispatched(false);
                    setFormState({
                      name: '',
                      phone: '',
                      topic: ENQUIRY_TOPICS[0],
                      message: '',
                    });
                  }}
                  className="mt-6 rounded-full border border-white/20 px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:border-[#315BFF]"
                >
                  Send Another Note
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {/* Topic Pills */}
                <div>
                  <div className="mb-2 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-[#F3EBDD]/75">
                    Enquiry Topic
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ENQUIRY_TOPICS.map((topic) => {
                      const active = formState.topic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() =>
                            setFormState((s) => ({ ...s, topic }))
                          }
                          className={`rounded-full px-3.5 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.12em] transition ${
                            active
                              ? 'border border-[#315BFF] bg-[#172C91] text-white'
                              : 'border border-white/15 bg-[#070709] text-[#F3EBDD]/70 hover:border-white/35 hover:text-white'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-[#F3EBDD]/75"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="e.g. Ananya Sharma"
                      className="w-full rounded-xl border border-white/15 bg-[#070709] px-4 py-3 text-sm text-white placeholder-[#F3EBDD]/35 outline-none transition focus:border-[#315BFF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-[#F3EBDD]/75"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, phone: e.target.value }))
                      }
                      placeholder={BRAND_CONFIG.phone}
                      className="w-full rounded-xl border border-white/15 bg-[#070709] px-4 py-3 text-sm text-white placeholder-[#F3EBDD]/35 outline-none transition focus:border-[#315BFF]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="mb-2 block text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-[#F3EBDD]/75"
                  >
                    Message / Special Request *
                  </label>
                  <textarea
                    id="contact-msg"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    placeholder="Tell us about your catering requirement or note for our chefs..."
                    className="w-full resize-none rounded-xl border border-white/15 bg-[#070709] px-4 py-3 text-sm text-white placeholder-[#F3EBDD]/35 outline-none transition focus:border-[#315BFF]"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#315BFF] bg-[#172C91] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#315BFF]"
                >
                  <Send size={14} />
                  <span>Send Directly via WhatsApp</span>
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
