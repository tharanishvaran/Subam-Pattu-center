import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useShowroom } from '../context/ShowroomContext';

/**
 * Floating WhatsApp enquiry button.
 * Intentionally remains hidden until a confirmed WhatsApp-enabled number
 * is set in `SITE_CONFIG.whatsappNumber` (or via Showroom Media Studio).
 */
export const WhatsAppWidget: React.FC = () => {
  const { whatsappNumber } = useShowroom();

  const href = buildWhatsAppUrl(
    whatsappNumber,
    'Hello Subam Pattu Center, I would like to enquire about your silk saree collections.'
  );

  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Enquiry — Subam Pattu Center"
      className="fixed bottom-20 lg:bottom-7 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 bg-[#9E071B] text-[#FFD447] border-2 border-[#FFD447] shadow-[0_14px_34px_rgba(92,4,16,0.35)] hover:bg-[#FFD447] hover:text-[#5C0410] font-bold transition-all duration-300"
    >
      <MessageCircle className="w-4 h-4" />
      <span className="text-[11px] uppercase tracking-[0.2em]">WhatsApp</span>
    </a>
  );
};
