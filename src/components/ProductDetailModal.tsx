import React, { useEffect } from 'react';
import { MessageCircle, MessageSquare, Phone, X } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { useShowroom } from '../context/ShowroomContext';

export const ProductDetailModal: React.FC = () => {
  const {
    activeProduct,
    closeProductDetail,
    requestEnquiry,
    whatsappNumber,
  } = useShowroom();

  useEffect(() => {
    if (!activeProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProductDetail();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProduct, closeProductDetail]);

  if (!activeProduct) return null;

  const waUrl = buildWhatsAppUrl(
    whatsappNumber,
    `Hello Subam Pattu Center, I would like to enquire about "${activeProduct.name}" (${activeProduct.category}).`
  );

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6 bg-[#211A18]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={activeProduct.name}
      onClick={closeProductDetail}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FFF4C4] text-[#5C0410] border-2 border-[#FFD447] grid grid-cols-1 md:grid-cols-12 shadow-[0_32px_90px_rgba(0,0,0,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeProductDetail}
          className="absolute top-3 right-3 z-20 p-2 bg-[#9E071B] text-[#FFD447] hover:bg-[#FFD447] hover:text-[#5C0410] border border-[#FFD447] transition-colors cursor-pointer"
          aria-label="Close product details"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Large Saree Photograph */}
        <div
          className={`md:col-span-7 aspect-[4/5] md:aspect-auto md:min-h-[460px] overflow-hidden flex items-center justify-center ${
            activeProduct.modelImage ? 'bg-white' : 'bg-[#5C0410]'
          }`}
        >
          <img
            src={activeProduct.image}
            alt={activeProduct.name}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Product Details & Enquiry Actions */}
        <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <span className="inline-block text-[10px] uppercase tracking-[0.26em] bg-[#FFD447] text-[#5C0410] font-bold px-3 py-1">
              {activeProduct.category}
            </span>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#9E071B] leading-tight">
              {activeProduct.name}
            </h3>

            {activeProduct.price && (
              <p className="text-lg font-bold text-[#9E071B]">
                {activeProduct.price}
              </p>
            )}

            <p className="text-sm text-[#5C0410] leading-relaxed">
              {activeProduct.description}
            </p>

            <div className="pt-3 border-t border-[#D97706]/50 space-y-1.5 text-xs text-[#5C0410]">
              <p>
                <span className="uppercase tracking-[0.18em] text-[#9E071B] font-bold">
                  Availability:{' '}
                </span>
                {activeProduct.available
                  ? 'Available at Showroom'
                  : 'Enquire for Availability'}
              </p>
              {activeProduct.occasion && (
                <p>
                  <span className="uppercase tracking-[0.18em] text-[#9E071B] font-bold">
                    Occasion:{' '}
                  </span>
                  {activeProduct.occasion}
                </p>
              )}
              <p>
                <span className="uppercase tracking-[0.18em] text-[#9E071B] font-bold">
                  Showroom:{' '}
                </span>
                {SITE_CONFIG.location}
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#D97706]/50">
            <button
              type="button"
              onClick={() =>
                requestEnquiry({
                  category: activeProduct.category,
                  productName: activeProduct.name,
                })
              }
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#9E071B] text-[#FFD447] hover:bg-[#7A0414] text-xs uppercase tracking-[0.22em] font-bold transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              Enquire Now
            </button>

            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 border-2 border-[#9E071B] text-[#9E071B] hover:bg-[#9E071B] hover:text-[#FFD447] text-xs uppercase tracking-[0.2em] font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Enquiry
              </a>
            )}

            <a
              href={`tel:${SITE_CONFIG.phones[0].tel}`}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-[11px] uppercase tracking-[0.2em] text-[#9E071B] font-bold hover:text-[#5C0410]"
            >
              <Phone className="w-3.5 h-3.5" />
              Call {SITE_CONFIG.phones[0].display}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
