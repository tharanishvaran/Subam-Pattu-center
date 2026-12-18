import React, { useEffect, useRef, useState } from 'react';
import { Crown, Gem, HeartHandshake, Sparkles } from 'lucide-react';

const PILLARS = [
  {
    icon: Sparkles,
    image: '/media/why-subam/traditional-collections.jpg',
    title: 'Beautiful Traditional Saree Collections',
    description:
      'Thoughtfully selected silk sarees celebrating rich Indian drapes, refined colour harmonies, and timeless elegance.',
  },
  {
    icon: Crown,
    image: '/media/why-subam/elegant-design.jpg',
    title: 'Elegant Designs for Special Occasions',
    description:
      'Curated selections suited for weddings, bridal muhurthams, festive celebrations, and milestone family gatherings.',
  },
  {
    icon: Gem,
    image: '/media/why-subam/traditional-fashion.jpg',
    title: 'Traditional Indian Fashion',
    description:
      'Honouring enduring Indian cultural style with classic Kanchipuram, Banarasi, Bridal, and Festive silk expressions.',
  },
  {
    icon: HeartHandshake,
    image: '/media/why-subam/personal-assistance.jpg',
    title: 'Personal Customer Assistance',
    description:
      'Attentive in-showroom guidance in Siruvanthadu, with dedicated support across every stage of your saree selection.',
  },
];

export const WhyChooseUsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);

  // Replayable IntersectionObserver matching section entrance style
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setEntered(entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      style={{ overflowX: 'hidden' }}
      className="bg-white text-[#1A080B] py-20 sm:py-28 border-t border-[#9E071B]/12 overflow-x-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div
          style={{
            opacity: entered ? 1 : 0,
            transform: entered
              ? 'translate3d(0, 0, 0)'
              : 'translate3d(0, 24px, 0)',
            transition:
              'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s ease',
          }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[#9E071B] font-bold">
            <span className="h-[2px] w-8 bg-[#D97706]" />
            <span>The Showroom Promise</span>
            <span className="h-[2px] w-8 bg-[#D97706]" />
          </div>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold tracking-wide text-[#9E071B]">
            Why Subam Pattu Center
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                style={{
                  opacity: entered ? 1 : 0,
                  transform: entered
                    ? 'translate3d(0, 0, 0) scale(1)'
                    : 'translate3d(0, 36px, 0) scale(0.94)',
                  transition:
                    'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease',
                  transitionDelay: entered ? `${index * 110}ms` : '0ms',
                }}
                className="will-change-transform flex"
              >
                <article className="group w-full rounded-2xl border border-[#D97706]/35 bg-gradient-to-b from-white via-[#FFFDF7] to-white p-6 sm:p-7 flex flex-col items-center text-center shadow-[0_12px_30px_rgba(92,4,16,0.06)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:border-[#9E071B] hover:shadow-[0_24px_48px_rgba(158,7,27,0.14),0_8px_22px_rgba(217,119,6,0.2)]">
                  {/* Top Index Number */}
                  <div className="w-full flex items-center justify-between mb-3">
                    <span className="h-[1px] w-8 bg-[#D97706]/40 group-hover:w-12 group-hover:bg-[#9E071B]/60 transition-all duration-300" />
                    <span className="text-[11px] font-bold tracking-[0.25em] text-[#D97706] group-hover:text-[#9E071B] transition-colors">
                      0{index + 1}
                    </span>
                    <span className="h-[1px] w-8 bg-[#D97706]/40 group-hover:w-12 group-hover:bg-[#9E071B]/60 transition-all duration-300" />
                  </div>

                  {/* Luxury Circular Medallion Portrait */}
                  <div className="relative my-2">
                    <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-[3.5px] bg-gradient-to-tr from-[#9E071B] via-[#FFD447] to-[#D97706] shadow-[0_12px_28px_rgba(158,7,27,0.2)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
                      <div className="w-full h-full rounded-full p-[3px] bg-white overflow-hidden">
                        <img
                          src={pillar.image}
                          alt={pillar.title}
                          loading="lazy"
                          className="w-full h-full rounded-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                      </div>
                    </div>

                    {/* Floating Corner Crimson & Gold Emblem */}
                    <span
                      className="absolute -bottom-1 -right-1 w-9 h-9 rounded-full bg-[#9E071B] text-[#FFD447] border-2 border-white shadow-md flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#FFD447] group-hover:text-[#5C0410]"
                      aria-hidden="true"
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.85} />
                    </span>
                  </div>

                  {/* Title & Divider */}
                  <h3 className="mt-4 font-display text-lg sm:text-xl font-bold leading-snug text-[#5C0410] group-hover:text-[#9E071B] transition-colors">
                    {pillar.title}
                  </h3>

                  <span className="my-3 h-[2px] w-10 bg-gradient-to-r from-[#9E071B] to-[#FFD447] group-hover:w-16 transition-all duration-300" />

                  <p className="text-sm text-[#5C0410]/85 leading-relaxed">
                    {pillar.description}
                  </p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
