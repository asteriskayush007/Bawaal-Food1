import { ArrowUp, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brandConfig';
import { CATEGORIES, type CategoryKey } from '../data/menuData';
import type { PageRoute } from '../types/navigation';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (cat: CategoryKey) => void;
}

const FOOTER_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'explore', label: 'Explore' },
  { id: 'menu', label: 'Complete Menu (57)' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate, onSelectCategory }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#050505] pt-16 pb-24 text-[#F3EBDD] sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-editorial text-4xl font-medium tracking-[0.06em] text-[#F3EBDD] text-left"
            >
              BAWAAL <span className="italic text-[#315BFF]">FOOD</span>
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F3EBDD]/60">
              {BRAND_CONFIG.heroTagline} Hand-rolled flaky parathas,
              bamboo-steamed momos, and roaring wok specialities crafted daily
              in LDA Colony, Lucknow.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#315BFF] bg-[#172C91] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#315BFF]"
              >
                <MessageCircle size={14} />
                <span>Order on WhatsApp</span>
                <ExternalLink size={12} />
              </a>

              {BRAND_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill rounded-full px-4 py-2 text-xs font-medium text-[#F3EBDD] transition hover:border-[#315BFF]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Four Corridors */}
          <div className="lg:col-span-2">
            <h4 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#315BFF]">
              Corridors
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="flex items-center gap-2 text-[#F3EBDD]/70 transition hover:translate-x-1 hover:text-white"
                  >
                    <span>{cat.name}</span>
                    <span className="text-xs text-[#F3EBDD]/35">
                      ({cat.dishCount})
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2">
            <h4 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#315BFF]">
              Pages
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-[#F3EBDD]/70 transition hover:translate-x-1 hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h4 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#315BFF]">
              Lucknow Kitchen
            </h4>
            <div className="mt-4 space-y-3.5 text-sm text-[#F3EBDD]/70">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="mt-1 shrink-0 text-[#315BFF]" />
                <span className="leading-relaxed">{BRAND_CONFIG.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={15} className="shrink-0 text-[#315BFF]" />
                <a
                  href={`tel:${BRAND_CONFIG.phone}`}
                  className="font-semibold text-white hover:text-[#315BFF]"
                >
                  {BRAND_CONFIG.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="shrink-0 text-[#315BFF]" />
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="hover:text-white"
                >
                  {BRAND_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={15} className="shrink-0 text-[#315BFF]" />
                <span>{BRAND_CONFIG.openingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back-to-top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#F3EBDD]/45">
          <div>
            © {new Date().getFullYear()} {BRAND_CONFIG.brandName}. All rights
            reserved. LDA Colony, Lucknow.
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#F3EBDD] transition hover:border-[#315BFF] hover:text-white"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
