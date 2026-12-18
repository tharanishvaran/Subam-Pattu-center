import React from 'react';

interface BrandMonogramProps {
  className?: string;
}

export const BrandMonogram: React.FC<BrandMonogramProps> = ({
  className = 'w-10 h-10',
}) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        stroke="#FFD447"
        strokeWidth="1.2"
        strokeOpacity="0.9"
      />
      <rect
        x="9"
        y="9"
        width="46"
        height="46"
        stroke="#FFD447"
        strokeWidth="0.7"
        strokeOpacity="0.55"
      />
      <path
        d="M32 9L34.5 13.5L32 16L29.5 13.5L32 9Z"
        fill="#FFD447"
      />
      <path
        d="M32 55L34.5 50.5L32 48L29.5 50.5L32 55Z"
        fill="#FFD447"
      />
      <text
        x="32"
        y="36.5"
        textAnchor="middle"
        fill="#FFD447"
        fontFamily="'Cinzel', 'Cormorant Garamond', Georgia, serif"
        fontSize="14.5"
        letterSpacing="2.2"
        fontWeight="700"
      >
        SPC
      </text>
    </svg>
  );
};
