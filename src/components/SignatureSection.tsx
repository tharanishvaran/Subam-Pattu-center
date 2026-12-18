import React, { useMemo } from 'react';
import { Eye, ImagePlus, MessageSquare } from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';
import { EditorialSilkPlate } from './EditorialSilkPlate';

export const SignatureSection: React.FC = () => {
  const {
    products,
    openProductDetail,
    requestEnquiry,
    openMediaStudio,
  } = useShowroom();

  const featuredProducts = useMemo(() => {
    const explicitlyFeatured = products.filter((p) => p.featured);
    return (explicitlyFeatured.length > 0 ? explicitlyFeatured : products).slice(
      0,
      6
    );
  }, [products]);

  return (
    <section
      id="signature-collection"
      className="bg-gradient-to-b from-[#FFF4C4] to-[#FFE89E] text-[#5C0410] py-20 sm:py-28 lg:py-32 border-b-2 border-[#D97706]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b-2 border-[#D97706]">
          <div>
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9E071B] font-bold">
              <span className="h-[2px] w-8 bg-[#D97706]" />
              <span>Signature Selection</span>
            </div>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold tracking-wide text-[#9E071B]">
              Featured Silk Editions
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#5C0410] leading-relaxed">
            Click any featured saree to inspect full editorial details or send a
            direct showroom enquiry.
          </p>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <article
                key={product.id}
                onClick={() => openProductDetail(product)}
                className="group relative bg-[#8B0018] overflow-hidden cursor-pointer border-2 border-[#FFD447] shadow-lg"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Elegant hover gradient & overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#5C0410]/95 via-[#5C0410]/35 to-transparent opacity-85 lg:opacity-75 lg:group-hover:opacity-95 transition-opacity duration-500" />

                <div className="absolute inset-x-0 bottom-0 p-6 text-[#FFF8DC] flex flex-col gap-2 transform transition-transform duration-500 lg:translate-y-2 lg:group-hover:translate-y-0">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#FFD447] font-bold">
                    {product.category}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FFD447] leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FFF3C4] line-clamp-2">
                    {product.description}
                  </p>

                  <div className="mt-3 pt-3 border-t border-[#FFD447]/35 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#FFD447] font-semibold">
                      <Eye className="w-3.5 h-3.5" />
                      Inspect Saree
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        requestEnquiry({
                          category: product.category,
                          productName: product.name,
                        });
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FFD447] text-[#5C0410] hover:bg-[#FFE885] text-[10px] uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-3 h-3" />
                      Enquire
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#D6B66D]/45 bg-[#F8F3E9] p-6 sm:p-10">
            <div className="lg:col-span-5">
              <EditorialSilkPlate
                title="Signature Showcase"
                subtitle="Featured sarees appear here once your supplied product photographs are marked as featured."
                label="Featured Sarees"
                tone="charcoal"
                aspectClassName="aspect-square"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#651B2B]">
                Verified Inventory Policy
              </p>
              <h3 className="font-display text-3xl sm:text-4xl text-[#541321]">
                Authentic Showroom Pieces Only
              </h3>
              <p className="text-sm sm:text-base text-[#211A18]/80 leading-relaxed max-w-xl">
                Every saree featured on Subam Pattu Center is displayed directly
                from your supplied photography. Load your saree photographs to
                preview the hover-reveal editorial grid and interactive detail
                modal right away.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={openMediaStudio}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#541321] text-[#F8F3E9] hover:bg-[#651B2B] text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  <ImagePlus className="w-4 h-4 text-[#D6B66D]" />
                  Add Featured Saree
                </button>
                <button
                  type="button"
                  onClick={() => requestEnquiry()}
                  className="px-6 py-3 border border-[#541321]/40 text-[#541321] hover:border-[#541321] text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  Request Showroom Consultation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
