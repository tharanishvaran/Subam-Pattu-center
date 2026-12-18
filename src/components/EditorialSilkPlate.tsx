import React from 'react';
import { ImagePlus } from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';

interface EditorialSilkPlateProps {
  title: string;
  subtitle?: string;
  label?: string;
  tone?: 'maroon' | 'burgundy' | 'charcoal' | 'ivory';
  aspectClassName?: string;
  showStudioButton?: boolean;
}

const TONE_MAP = {
  maroon: {
    bg: 'bg-[#541321]',
    text: 'text-[#F8F3E9]',
    muted: 'text-[#F4EBDD]/75',
    border: 'border-[#D6B66D]/35',
    accent: '#D6B66D',
  },
  burgundy: {
    bg: 'bg-[#651B2B]',
    text: 'text-[#F8F3E9]',
    muted: 'text-[#F4EBDD]/75',
    border: 'border-[#D6B66D]/35',
    accent: '#D6B66D',
  },
  charcoal: {
    bg: 'bg-[#211A18]',
    text: 'text-[#F8F3E9]',
    muted: 'text-[#F4EBDD]/70',
    border: 'border-[#D6B66D]/30',
    accent: '#D6B66D',
  },
  ivory: {
    bg: 'bg-[#F4EBDD]',
    text: 'text-[#211A18]',
    muted: 'text-[#211A18]/70',
    border: 'border-[#541321]/25',
    accent: '#541321',
  },
};

/**
 * Luxury woven-silk editorial frame rendered only when supplied showroom/saree
 * photography has not yet been uploaded. Never substitutes stock photography.
 */
export const EditorialSilkPlate: React.FC<EditorialSilkPlateProps> = ({
  title,
  subtitle,
  label = 'Supplied Photography Showcase',
  tone = 'maroon',
  aspectClassName = 'aspect-[4/5]',
  showStudioButton = true,
}) => {
  const { openMediaStudio } = useShowroom();
  const palette = TONE_MAP[tone];

  return (
    <div
      className={`relative overflow-hidden ${palette.bg} ${aspectClassName} flex flex-col justify-between p-6 sm:p-8 border ${palette.border}`}
    >
      {/* Subtle Zari Temple Border SVG Geometry */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
        viewBox="0 0 400 500"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`zari-grid-${tone}`}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M20 0L40 20L20 40L0 20Z"
              fill="none"
              stroke={palette.accent}
              strokeWidth="0.6"
            />
            <circle cx="20" cy="20" r="1.4" fill={palette.accent} />
          </pattern>
        </defs>
        <rect width="400" height="500" fill={`url(#zari-grid-${tone})`} />
      </svg>

      {/* Hairline inner frame */}
      <div
        className={`pointer-events-none absolute inset-3 sm:inset-4 border ${palette.border}`}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span
          className={`text-[10px] uppercase tracking-[0.26em] font-medium ${palette.muted}`}
        >
          {label}
        </span>
        <span
          className="h-px w-10 bg-[#D6B66D]/60 shrink-0"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 my-auto py-6 text-center">
        <p
          className={`font-display text-2xl sm:text-3xl tracking-wide leading-tight ${palette.text}`}
        >
          {title}
        </p>
        {subtitle && (
          <p
            className={`mt-3 text-xs sm:text-sm max-w-xs mx-auto leading-relaxed ${palette.muted}`}
          >
            {subtitle}
          </p>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3 pt-4 border-t border-[#D6B66D]/20">
        <span
          className={`text-[10px] uppercase tracking-[0.22em] ${palette.muted}`}
        >
          Subam Pattu Center
        </span>
        {showStudioButton && (
          <button
            type="button"
            onClick={openMediaStudio}
            className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 border ${palette.border} ${palette.text} hover:border-[#D6B66D] hover:text-[#D6B66D] transition-colors cursor-pointer`}
          >
            <ImagePlus className="w-3 h-3" />
            Add Photo
          </button>
        )}
      </div>
    </div>
  );
};
