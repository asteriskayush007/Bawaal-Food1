import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Lenis from 'lenis';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext';
import type { CategoryKey } from './data/menuData';
import type {
  CategoryFilterValue,
  DietaryFilterValue,
} from './components/CategoryFilter';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PageHeader } from './components/PageHeader';
import { FeaturedCollection } from './components/FeaturedCollection';
import { MenuSection } from './components/MenuSection';
import { SpecialOffers } from './components/SpecialOffers';
import { AboutSection } from './components/AboutSection';
import { Gallery } from './components/Gallery';
import { ContactSection } from './components/ContactSection';
import { CartPage } from './components/CartPage';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { ProductModal } from './components/ProductModal';
import { CheckoutModal } from './components/CheckoutModal';
import {
  ROUTE_HASH_MAP,
  parseHashToRoute,
  type PageRoute,
} from './types/navigation';
import { gsap, ScrollTrigger, prefersReducedMotion } from './lib/gsap';

function BawaalFoodApp() {
  const {
    activeProductModal,
    setActiveProductModal,
    toastMessage,
    totalItemsCount,
    subtotal,
  } = useCart();

  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    parseHashToRoute(window.location.hash)
  );
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilterValue>('all');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [preloaderDone, setPreloaderDone] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Pause Lenis/scroll while preloader is active
  useEffect(() => {
    if (!preloaderDone) {
      document.body.style.overflow = 'hidden';
      lenisRef.current?.stop();
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
      ScrollTrigger.refresh();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [preloaderDone]);

  // Initialize Lenis smooth scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Sync browser hash back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashToRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll to top & refresh ScrollTrigger on page change
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => window.clearTimeout(refreshId);
  }, [currentPage]);

  const navigateTo = (page: PageRoute) => {
    const targetHash = ROUTE_HASH_MAP[page];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentPage(page);
  };

  const handleSelectCategory = (category: CategoryKey) => {
    setSelectedCategory(category);
    setDietaryFilter('all');
    navigateTo('menu');
  };

  const handleSearchTrigger = () => {
    navigateTo('menu');
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 320);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F3EBDD]">
      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onSearchTrigger={handleSearchTrigger}
      />

      <main className="min-h-[80vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentPage === 'home' && (
              <>
                <Hero
                  ready={preloaderDone}
                  onExploreMenu={() => navigateTo('menu')}
                  onDiscoverTaste={() => navigateTo('explore')}
                />
                <FeaturedCollection
                  onSelectCategory={handleSelectCategory}
                  onOpenDishDetails={(dish) => setActiveProductModal(dish)}
                  onViewAllMenu={() => navigateTo('menu')}
                />
                <SpecialOffers />
                <section className="border-t border-white/10 bg-[#050505] py-20 sm:py-28">
                  <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
                    <div className="lg:col-span-7">
                      <div className="mb-3 flex items-center gap-3">
                        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#315BFF]">
                          LUCKNOW KITCHEN EDITION
                        </span>
                        <span className="h-[1px] w-10 bg-white/25" />
                      </div>
                      <h2 className="font-editorial text-4xl font-medium leading-[0.94] text-[#F3EBDD] sm:text-5xl">
                        Crafted From Dawn Till{' '}
                        <span className="italic font-normal text-white">
                          Late Night.
                        </span>
                      </h2>
                      <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F3EBDD]/65 sm:text-base">
                        At Power House Chauraha, LDA Colony, every spice blend is
                        dry-roasted in-house, every paratha is hand-tossed on
                        iron tawas, and every momo is folded fresh for Lucknow.
                      </p>
                      <div className="mt-8 flex flex-wrap gap-3.5">
                        <button
                          type="button"
                          onClick={() => navigateTo('about')}
                          className="group inline-flex items-center gap-2.5 rounded-full border border-[#315BFF] bg-[#172C91] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#315BFF]"
                        >
                          <span>Read Our Story</span>
                          <ArrowRight
                            size={14}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigateTo('gallery')}
                          className="glass-pill group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F3EBDD] transition hover:border-white/55 hover:text-white"
                        >
                          <span>View Visual Gallery</span>
                          <ArrowRight
                            size={14}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 lg:col-span-5">
                      <div className="editorial-card overflow-hidden rounded-2xl">
                        <img
                          src="./images/food/gallery-dumplings.jpg"
                          alt="Bamboo steamed dumplings"
                          loading="lazy"
                          className="h-56 w-full object-cover brightness-105 transition-transform duration-700 hover:scale-108"
                        />
                      </div>
                      <div className="editorial-card translate-y-4 overflow-hidden rounded-2xl">
                        <img
                          src="./images/food/chinese-wings.jpg"
                          alt="Glazed chicken lollipops"
                          loading="lazy"
                          className="h-56 w-full object-cover brightness-105 transition-transform duration-700 hover:scale-108"
                        />
                      </div>
                    </div>
                  </div>
                </section>
              </>
            )}

            {currentPage === 'explore' && (
              <>
                <PageHeader
                  indexLabel="01"
                  eyebrow="EXPLORE BAWAAL FOOD"
                  titlePrefix="The Culinary"
                  titleItalic="Corridors."
                  subtitle="Discover our four master corridors, signature Lucknowi street picks, and daily kitchen combo pairings."
                  onBackHome={() => navigateTo('home')}
                />
                <FeaturedCollection
                  onSelectCategory={handleSelectCategory}
                  onOpenDishDetails={(dish) => setActiveProductModal(dish)}
                  onViewAllMenu={() => navigateTo('menu')}
                />
                <SpecialOffers />
              </>
            )}

            {currentPage === 'menu' && (
              <>
                <PageHeader
                  indexLabel="02"
                  eyebrow="AUTHENTIC LUCKNOW MENU"
                  titlePrefix="All 57"
                  titleItalic="Creations."
                  subtitle="Filter across Rolls, Momos, Indo-Chinese starters, and Wok Rice & Noodles with verified Full & Half pricing."
                  onBackHome={() => navigateTo('home')}
                />
                <MenuSection
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  dietaryFilter={dietaryFilter}
                  onDietaryChange={setDietaryFilter}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  searchInputRef={searchInputRef}
                  onOpenDishDetails={(dish) => setActiveProductModal(dish)}
                />
              </>
            )}

            {currentPage === 'about' && (
              <>
                <PageHeader
                  indexLabel="03"
                  eyebrow="OUR PHILOSOPHY & CRAFT"
                  titlePrefix="About"
                  titleItalic="Bawaal Food."
                  subtitle="Where Lucknowi culinary craft meets bold contemporary food editorial—fresh cuts, house-roasted spices, and zero shortcuts."
                  onBackHome={() => navigateTo('home')}
                />
                <AboutSection />
              </>
            )}

            {currentPage === 'gallery' && (
              <>
                <PageHeader
                  indexLabel="04"
                  eyebrow="VISUAL ARCHIVE"
                  titlePrefix="The Flavour"
                  titleItalic="Gallery."
                  subtitle="Close-up kitchen studies of flaky tawa parathas, steaming bamboo baskets, crisp panko momos, and high-flame wok glazes."
                  onBackHome={() => navigateTo('home')}
                />
                <Gallery onOpenDishDetails={(dish) => setActiveProductModal(dish)} />
              </>
            )}

            {currentPage === 'contact' && (
              <>
                <PageHeader
                  indexLabel="05"
                  eyebrow="VISIT & ENQUIRE"
                  titlePrefix="Lucknow"
                  titleItalic="Headquarters."
                  subtitle="Power House Chauraha, LDA Colony, Lucknow—open daily from 6:00 AM to 11:30 PM for dine-in, takeaway, and WhatsApp delivery."
                  onBackHome={() => navigateTo('home')}
                />
                <ContactSection />
              </>
            )}

            {currentPage === 'cart' && (
              <>
                <PageHeader
                  indexLabel="06"
                  eyebrow="ORDER REVIEW & DISPATCH"
                  titlePrefix="Your Crave"
                  titleItalic="Bag."
                  subtitle="Review your selected dishes, adjust quantities, and dispatch your order directly to our Lucknow kitchen on WhatsApp."
                  onBackHome={() => navigateTo('menu')}
                />
                <CartPage onBrowseMenu={() => navigateTo('menu')} />
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigateTo} onSelectCategory={handleSelectCategory} />

      {/* Toast Notification -> Opens Dedicated Cart Page */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="glass-panel fixed bottom-20 right-4 z-[85] flex items-center gap-3.5 rounded-2xl border border-[#315BFF]/55 px-4 py-3 text-xs font-medium text-white shadow-2xl sm:bottom-6 sm:right-6"
          >
            <span className="h-2 w-2 rounded-full bg-[#315BFF]" />
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => navigateTo('cart')}
              className="rounded-full bg-[#315BFF] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-[#050505]"
            >
              View Bag
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Floating Bag Bar -> Opens Dedicated Cart Page */}
      <AnimatePresence>
        {totalItemsCount > 0 && currentPage !== 'cart' && (
          <motion.button
            type="button"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            onClick={() => navigateTo('cart')}
            className="glass-panel fixed bottom-4 left-4 right-4 z-[75] flex items-center justify-between rounded-full border border-[#315BFF]/65 bg-[#0B0F24]/92 px-5 py-3 text-white shadow-2xl sm:hidden"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#315BFF]">
                <ShoppingBag size={14} />
              </span>
              <div className="text-left">
                <div className="text-xs font-semibold uppercase tracking-[0.12em]">
                  {totalItemsCount} {totalItemsCount === 1 ? 'Item' : 'Items'}
                </div>
                <div className="text-[0.7rem] text-[#F3EBDD]/75">
                  Subtotal ₹{subtotal}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#050505]">
              <span>View Bag</span>
              <ArrowRight size={12} />
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Modals */}
      <ProductModal
        dish={activeProductModal}
        onClose={() => setActiveProductModal(null)}
      />
      <CheckoutModal />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <BawaalFoodApp />
      </CartProvider>
    </MotionConfig>
  );
}

export default App;
