import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Calendar,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { useShowroom } from '../context/ShowroomContext';

gsap.registerPlugin(ScrollTrigger);

export const ContactSection: React.FC = () => {
  const { whatsappNumber } = useShowroom();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const generalWaUrl = buildWhatsAppUrl(
    whatsappNumber,
    'Hello Subam Pattu Center, I would like to enquire about your silk saree collections.'
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="scroll-mt-16 bg-white text-[#1A080B] py-20 sm:py-28 lg:py-32 border-t border-[#9E071B]/12"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="contact-reveal text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9E071B] font-bold">
            <span className="h-[2px] w-8 bg-[#D97706]" />
            <span>Visit or Reach Us</span>
            <span className="h-[2px] w-8 bg-[#D97706]" />
          </div>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-wide text-[#9E071B]">
            Visit Subam Pattu Center
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#5C0410]/85 leading-relaxed">
            Serving families across Siruvanthadu, Villupuram, Puducherry,
            Kandamangalam, Valudavur, Vikravandi, Thirubuvanai &amp; Villianur
            for Kanchipuram bridal silk, muhurtham, tissue, 9-yard madisar, and
            handloom cotton sarees — open all days including Sunday.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Showroom Information Card */}
          <div className="contact-reveal lg:col-span-6 space-y-6 bg-[#9E071B] text-[#FFF8DC] p-7 sm:p-10 border-2 border-[#FFD447] shadow-[0_18px_48px_rgba(139,0,24,0.16)] flex flex-col justify-between">
            <div className="space-y-6">
              <div className="space-y-2 border-b border-[#FFD447]/35 pb-5">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#FFD447] font-bold">
                  Showroom Details
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-wider text-[#FFD447]">
                  {SITE_CONFIG.brandName}
                </h3>
                <p className="text-xs text-[#FFF3C4]">
                  Proprietor: {SITE_CONFIG.proprietor} &middot; Leader:{' '}
                  {SITE_CONFIG.leader}
                </p>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#FFD447] mt-1 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#FFD447] font-bold">
                      Location
                    </p>
                    {SITE_CONFIG.googleMapsLinkUrl ? (
                      <a
                        href={SITE_CONFIG.googleMapsLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-[#FFF8DC] hover:text-[#FFD447] underline underline-offset-4 decoration-[#FFD447]/65 transition-colors"
                      >
                        <span>{SITE_CONFIG.location}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#FFD447] shrink-0" />
                      </a>
                    ) : (
                      <p className="mt-1 text-[#FFF8DC]">{SITE_CONFIG.location}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Calendar className="w-4 h-4 text-[#FFD447] mt-1 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#FFD447] font-bold">
                      Weekly Schedule
                    </p>
                    <p className="mt-1 text-[#FFF8DC] font-semibold">
                      {SITE_CONFIG.sundayShopNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Configurable Google Maps Slot */}
            <div className="pt-5 border-t border-[#FFD447]/30">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#FFD447] font-bold mb-3">
                Showroom Map
              </p>
              {SITE_CONFIG.googleMapsEmbedUrl ? (
                <div className="space-y-3">
                  <div className="aspect-[16/10] w-full overflow-hidden border border-[#FFD447]/60">
                    <iframe
                      title="Subam Pattu Center Location Map"
                      src={SITE_CONFIG.googleMapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                    />
                  </div>
                  {SITE_CONFIG.googleMapsLinkUrl && (
                    <a
                      href={SITE_CONFIG.googleMapsLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#FFD447] text-[#5C0410] hover:bg-[#FFE885] text-xs uppercase tracking-[0.18em] font-bold shadow transition-colors"
                    >
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>Open Location in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  )}
                </div>
              ) : (
                <div className="border border-[#FFD447]/45 bg-[#5C0410]/70 p-4 text-xs text-[#FFF3C4] space-y-3">
                  <div className="space-y-1">
                    <p className="font-bold text-[#FFD447]">
                      {SITE_CONFIG.location}
                    </p>
                    <p className="leading-relaxed">
                      Visit our Siruvanthadu silk showroom, open all days
                      including Sunday for family &amp; bridal shopping.
                    </p>
                  </div>
                  {SITE_CONFIG.googleMapsLinkUrl && (
                    <a
                      href={SITE_CONFIG.googleMapsLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#FFD447] text-[#5C0410] hover:bg-[#FFE885] text-xs uppercase tracking-[0.18em] font-bold shadow transition-colors"
                    >
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>Open Location in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Direct Telephone & Email Card on White */}
          <div className="contact-reveal lg:col-span-6 space-y-6 bg-white p-7 sm:p-10 border-2 border-[#D97706]/45 shadow-[0_14px_40px_rgba(92,4,16,0.08)] flex flex-col justify-between">
            <div className="space-y-6">
              <div className="space-y-2 border-b border-[#D97706]/30 pb-5">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#D97706] font-bold">
                  Direct Contact
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#5C0410]">
                  Speak with Our Showroom
                </h3>
                <p className="text-xs sm:text-sm text-[#5C0410]/80">
                  Tap any showroom telephone line to call directly or email us for
                  silk availability and bridal appointments.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E071B] font-bold flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#D97706]" />
                  Telephone Lines
                </p>
                <div className="flex flex-col gap-2.5">
                  {SITE_CONFIG.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="inline-flex items-center justify-between px-4 py-3 border border-[#9E071B]/30 bg-[#FFFDF8] text-[#5C0410] hover:bg-[#9E071B] hover:text-[#FFD447] hover:border-[#9E071B] transition-colors"
                    >
                      <span className="tracking-wider font-bold text-sm">
                        {phone.display}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold">
                        Call Now
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#D97706]/30 space-y-3">
              <a
                href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                  'Silk Saree Showroom Enquiry — Subam Pattu Center'
                )}`}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#FFD447] text-[#5C0410] hover:bg-[#FFE885] text-xs uppercase tracking-[0.2em] font-bold transition-colors shadow"
              >
                <Mail className="w-4 h-4" />
                Email: {SITE_CONFIG.email}
              </a>

              {generalWaUrl && (
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#9E071B] text-[#FFD447] hover:bg-[#7A0414] text-xs uppercase tracking-[0.2em] font-bold transition-colors shadow"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Showroom Enquiry
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
