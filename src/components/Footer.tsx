import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Try the Look', href: '#try-the-look' },
  { label: 'Pick a Selection', href: '#pick-a-selection' },
  { label: 'Bridal Collection', href: '#bridal-collection' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const scrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#5C0410] text-[#FFF8DC] border-t-2 border-[#FFD447] pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#FFD447]/30">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <img
                src="/logo.png"
                alt="Subam Pattu Center Logo"
                className="w-14 h-14 rounded-full border-2 border-[#FFD447] object-cover shadow-md shrink-0"
              />
              <div>
                <h2 className="font-display text-2xl font-bold tracking-[0.2em] text-[#FFD447]">
                  {SITE_CONFIG.brandName}
                </h2>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#FFF8DC]">
                  Siruvanthadu &middot; Tamil Nadu
                </p>
              </div>
            </div>

            <p className="font-editorial italic text-lg text-[#FFD447]">
              &ldquo;Celebrating the timeless beauty of Indian silk.&rdquo;
            </p>

            <div className="text-xs text-[#FFF3C4] space-y-1">
              <p>Proprietor: {SITE_CONFIG.proprietor}</p>
              <p>Leader: {SITE_CONFIG.leader}</p>
              <p className="text-[#FFD447] font-semibold">
                {SITE_CONFIG.sundayShopNote}
              </p>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-[#FFD447] font-bold">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => scrollTo(e, item.href)}
                    className="text-[#FFF3C4] hover:text-[#FFD447] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-[#FFD447] font-bold">
              Contact
            </h3>
            <div className="space-y-3 text-sm text-[#FFF3C4]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFD447] mt-0.5 shrink-0" />
                {SITE_CONFIG.googleMapsLinkUrl ? (
                  <a
                    href={SITE_CONFIG.googleMapsLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FFD447] underline underline-offset-4 decoration-[#FFD447]/60 transition-colors"
                  >
                    {SITE_CONFIG.location}
                  </a>
                ) : (
                  <span>{SITE_CONFIG.location}</span>
                )}
              </div>

              <div className="space-y-1.5">
                {SITE_CONFIG.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="flex items-center gap-2.5 hover:text-[#FFD447] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#FFD447] shrink-0" />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2.5 hover:text-[#FFD447] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#FFD447] shrink-0" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF3C4]/80">
          <p>&copy; 2026 Subam Pattu Center. All Rights Reserved.</p>
          <p className="uppercase tracking-[0.2em] text-[10px] text-[#FFD447] font-bold">
            {SITE_CONFIG.sundayShopNote}
          </p>
        </div>
      </div>
    </footer>
  );
};
