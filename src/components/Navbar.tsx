import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, ShoppingBag, X, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brandConfig';
import { useCart } from '../context/CartContext';
import type { PageRoute } from '../types/navigation';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onSearchTrigger: () => void;
}

const NAV_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'explore', label: 'Explore' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  currentPage,
  onNavigate,
  onSearchTrigger,
}: NavbarProps) {
  const { totalItemsCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#050505]/88 py-3.5 backdrop-blur-xl'
            : 'border-b border-white/[0.05] bg-[#050505]/45 py-4 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Hamburger + Brand Wordmark */}
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 bg-white/[0.03] text-[#F3EBDD] transition hover:border-[#315BFF] hover:text-white lg:hidden"
            >
              <Menu size={18} strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="group flex items-baseline gap-2 text-left"
            >
              <span className="font-editorial text-2xl font-medium tracking-[0.06em] text-[#F3EBDD] sm:text-[1.65rem]">
                BAWAAL{' '}
                <span className="italic font-normal text-white transition-colors group-hover:text-[#315BFF]">
                  FOOD
                </span>
              </span>
            </button>
          </div>

          {/* Center: Minimal Editorial Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-9 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative py-1 text-[0.76rem] font-medium uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#F3EBDD]/70 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#315BFF]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Search + Order Bag */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onSearchTrigger();
              }}
              aria-label="Search menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F3EBDD]/85 transition hover:border-[#315BFF] hover:text-white"
            >
              <Search size={15} strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('cart')}
              aria-label="Open order bag page"
              className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] backdrop-blur-md transition ${
                currentPage === 'cart'
                  ? 'border-[#315BFF] bg-[#172C91] text-white'
                  : 'border-white/20 bg-white/[0.05] text-[#F3EBDD] hover:border-[#315BFF] hover:bg-[#172C91] hover:text-white'
              }`}
            >
              <ShoppingBag size={14} strokeWidth={1.8} />
              <span className="hidden sm:inline">Bag</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#315BFF] px-1.5 text-[0.68rem] font-semibold text-white">
                {totalItemsCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md lg:hidden"
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-[82%] max-w-sm flex-col justify-between border-r border-white/10 bg-[#08080A]/98 p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <div className="font-editorial text-2xl font-medium tracking-wider text-[#F3EBDD]">
                      BAWAAL <span className="italic text-[#315BFF]">FOOD</span>
                    </div>
                    <div className="mt-0.5 text-[0.65rem] uppercase tracking-[0.22em] text-[#F3EBDD]/50">
                      {BRAND_CONFIG.city} Kitchen
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F3EBDD] hover:border-[#315BFF]"
                  >
                    <X size={17} />
                  </button>
                </div>

                <nav className="mt-7 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('home')}
                    className={`flex items-center justify-between border-b border-white/[0.06] px-2 py-3 text-left transition ${
                      currentPage === 'home'
                        ? 'text-white'
                        : 'text-[#F3EBDD]/70 hover:text-white'
                    }`}
                  >
                    <span className="font-editorial text-2xl">Home</span>
                    <span className="font-mono text-xs text-[#315BFF]">00</span>
                  </button>
                  {NAV_LINKS.map((link, idx) => {
                    const isActive = currentPage === link.id;
                    return (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => handleLinkClick(link.id)}
                        className={`flex items-center justify-between border-b border-white/[0.06] px-2 py-3 text-left transition ${
                          isActive
                            ? 'text-white'
                            : 'text-[#F3EBDD]/70 hover:text-white'
                        }`}
                      >
                        <span className="font-editorial text-2xl">
                          {link.label}
                        </span>
                        <span className="font-mono text-xs text-[#315BFF]">
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-5 text-xs text-[#F3EBDD]/65">
                <div className="flex items-start gap-2.5">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-[#315BFF]" />
                  <span className="leading-relaxed">{BRAND_CONFIG.address}</span>
                </div>
                <a
                  href={`tel:${BRAND_CONFIG.phone}`}
                  className="flex items-center gap-2.5 font-medium text-[#F3EBDD] hover:text-[#315BFF]"
                >
                  <Phone size={14} className="shrink-0 text-[#315BFF]" />
                  <span>{BRAND_CONFIG.phone}</span>
                </a>
                <div className="pt-1 text-[0.66rem] uppercase tracking-[0.18em] text-[#F3EBDD]/45">
                  {BRAND_CONFIG.openingHours}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
