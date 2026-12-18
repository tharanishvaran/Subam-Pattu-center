import React from 'react';
import { MessageSquare, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useShowroom } from '../context/ShowroomContext';

export const MobileActionBar: React.FC = () => {
  const { requestEnquiry } = useShowroom();

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#8B0018]/95 backdrop-blur-md border-t-2 border-[#FFD447] px-4 py-2.5 flex items-center gap-3 shadow-[0_-8px_30px_rgba(92,4,16,0.35)]">
      <a
        href={`tel:${SITE_CONFIG.phones[0].tel}`}
        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 border border-[#FFD447] text-[#FFD447] text-[11px] uppercase tracking-[0.18em] font-bold"
      >
        <Phone className="w-3.5 h-3.5" />
        Call Showroom
      </a>
      <button
        type="button"
        onClick={() => requestEnquiry()}
        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 bg-[#FFD447] text-[#5C0410] font-bold text-[11px] uppercase tracking-[0.18em] cursor-pointer"
      >
        <MessageSquare className="w-3.5 h-3.5" />
        Enquire Now
      </button>
    </div>
  );
};
