import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Try the Look', href: '#try-the-look', id: 'try-the-look' },
  { label: 'Pick a Selection', href: '#pick-a-selection', id: 'pick-a-selection' },
  { label: 'Bridal Collection', href: '#bridal-collection', id: 'bridal-collection' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Our Story', href: '#our-story', id: 'our-story' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);

      const offsets = NAV_LINKS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return {
          id: item.id,
          top: Math.abs(el.getBoundingClientRect().top - 120),
        };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) {
        setActiveSection(offsets[0].id);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled
          ? 'bg-[#8B0018]/95 backdrop-blur-md border-b-2 border-[#FFD447] py-3 shadow-[0_12px_36px_rgba(92,4,16,0.3)]'
          : 'bg-gradient-to-b from-[#4D030E]/85 via-[#6E0515]/40 to-transparent py-5'
          }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="group inline-flex items-center gap-3 leading-none focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FFD447]"
            aria-label="Subam Pattu Center Home"
          >
            <img
              src="/logo.png"
              alt="Subam Pattu Center Logo"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#FFD447]/80 object-cover shadow-md shrink-0"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl sm:text-2xl font-bold tracking-[0.24em] text-[#FFD447] group-hover:text-[#FFF8DC] transition-colors">
                {SITE_CONFIG.brandShortTop}
              </span>
              <span className="mt-1 text-[9px] sm:text-[10px] tracking-[0.34em] uppercase text-[#FFF8DC] font-semibold">
                {SITE_CONFIG.brandShortBottom}
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                data-active={activeSection === item.id}
                className={`nav-gold-link whitespace-nowrap text-[11px] xl:text-xs uppercase tracking-[0.14em] xl:tracking-[0.18em] font-semibold transition-colors ${
                  activeSection === item.id
                    ? 'text-[#FFD447]'
                    : 'text-[#FFF8DC] hover:text-[#FFD447]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Utilities */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${SITE_CONFIG.phones[0].tel}`}
              className="inline-flex items-center gap-2 whitespace-nowrap text-[11px] uppercase tracking-[0.16em] text-[#5C0410] bg-[#FFD447] hover:bg-[#FFE885] px-4 py-2 font-bold transition-colors shadow"
            >
              <Phone className="w-3.5 h-3.5" />
              {SITE_CONFIG.phones[0].display}
            </a>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden inline-flex items-center justify-center p-2 text-[#FFD447] hover:text-[#FFF8DC] border border-[#FFD447]/60 transition-colors cursor-pointer"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${mobileOpen
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
          }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-[#211A18]/75 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-[86%] max-w-sm bg-[#8B0018] border-l-2 border-[#FFD447] flex flex-col justify-between p-7 overflow-y-auto transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          aria-label="Mobile Navigation"
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#FFD447]/30">
              <div className="flex items-center gap-3 leading-none">
                <img
                  src="/logo.png"
                  alt="Subam Pattu Center Logo"
                  className="w-10 h-10 rounded-full border border-[#FFD447]/80 object-cover shadow shrink-0"
                />
                <div className="flex flex-col leading-none">
                  <span className="font-display text-xl font-bold tracking-[0.24em] text-[#FFD447]">
                    {SITE_CONFIG.brandShortTop}
                  </span>
                  <span className="mt-1 text-[9px] tracking-[0.32em] uppercase text-[#FFF8DC] font-semibold">
                    {SITE_CONFIG.brandShortBottom}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-[#FFD447] hover:text-[#FFF8DC] border border-[#FFD447]/50 cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-5">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`flex items-baseline justify-between border-b border-[#FFD447]/15 pb-3 transition-colors ${activeSection === item.id
                    ? 'text-[#FFD447]'
                    : 'text-[#FFF8DC] hover:text-[#FFD447]'
                    }`}
                >
                  <span className="font-display text-2xl font-semibold tracking-wide">
                    {item.label}
                  </span>
                  <span className="text-[10px] tracking-[0.22em] text-[#FFD447]/85 font-semibold">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#FFD447]/25 space-y-2 text-xs text-[#FFF3C4]">
            <p className="uppercase tracking-[0.2em] text-[#FFD447] text-[10px] font-bold">
              Showroom Desk
            </p>
            <p>{SITE_CONFIG.location}</p>
            <p className="text-[#FFD447] font-semibold">{SITE_CONFIG.sundayShopNote}</p>
            <div className="pt-2 flex flex-wrap gap-3">
              {SITE_CONFIG.phones.map((phone) => (
                <a
                  key={phone.tel}
                  href={`tel:${phone.tel}`}
                  className="inline-flex items-center gap-1.5 text-[#FFF8DC] hover:text-[#FFD447] underline underline-offset-4 decoration-[#FFD447]/60"
                >
                  <Phone className="w-3 h-3 text-[#FFD447]" />
                  {phone.display}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};
