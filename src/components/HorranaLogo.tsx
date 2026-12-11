import React from 'react';

interface HorranaLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
  showSubtitle?: boolean;
}

export const HorranaLogo: React.FC<HorranaLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'dark',
  showSubtitle = true,
}) => {
  const isDark = variant === 'dark';
  const textColor = isDark ? '#382012' : '#FAF7F2';
  const accentColor = isDark ? '#A65E2E' : '#E8A36E';
  const circleColor = isDark ? '#4A2E1D' : '#DFD0C1';
  const wheatColor = isDark ? '#8C5229' : '#DDBE9B';

  const dimensions = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24 sm:w-28 sm:h-28',
    lg: 'w-36 h-36 sm:w-44 sm:h-44',
  }[size];

  return (
    <div className={`flex flex-col items-center justify-center select-none text-center ${className}`}>
      <svg
        viewBox="0 0 320 320"
        className={`${dimensions} drop-shadow-sm`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Logo Horrana - Simples, artesanal, irresistível"
      >
        {/* Outer Circular Seal Rings */}
        <circle cx="160" cy="160" r="150" stroke={circleColor} strokeWidth="3" strokeDasharray="300 6" opacity="0.9" />
        <circle cx="160" cy="160" r="142" stroke={circleColor} strokeWidth="1.5" opacity="0.6" />
        <circle cx="160" cy="160" r="134" stroke={circleColor} strokeWidth="2.5" />

        {/* Top Arc Bread Illustration */}
        <g transform="translate(90, 36)">
          {/* Bread Loaf / Pão de forma artesanal */}
          <path
            d="M25 80 C 15 55, 30 30, 60 28 C 75 27, 105 28, 120 40 C 130 48, 132 65, 120 82 Z"
            fill={accentColor}
            opacity="0.95"
          />
          {/* Sliced face of the bread (front) */}
          <path
            d="M30 42 C 45 28, 60 30, 68 45 L 68 85 C 65 92, 35 92, 30 85 Z"
            fill="#FFF9F2"
            stroke={circleColor}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Swirl / Crust Top Detail */}
          <path
            d="M40 38 C 50 32, 60 36, 65 44"
            stroke={accentColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Bread back body */}
          <path
            d="M68 45 C 85 30, 115 35, 118 55 L 118 80 C 115 88, 70 90, 68 85 Z"
            fill={circleColor}
          />
          {/* Under-shadow lines */}
          <path
            d="M15 92 Q 70 82 125 92"
            stroke={circleColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* Central Brand Name: HORRANA */}
        <text
          x="160"
          y="180"
          textAnchor="middle"
          fill={textColor}
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 700,
            fontSize: '38px',
            letterSpacing: '0.18em',
          }}
        >
          HORRANA
        </text>

        {/* Decorative divider with wheat sprigs */}
        <g transform="translate(160, 206)">
          {/* Central diamond dot */}
          <circle cx="0" cy="0" r="2.5" fill={accentColor} />
          
          {/* Left wheat branch */}
          <path d="M-8 0 Q -35 -2 -65 0" stroke={wheatColor} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M-22 -1 Q -28 -7 -26 -12 Q -22 -10 -20 -3" fill={wheatColor} />
          <path d="M-34 -1 Q -40 -7 -38 -12 Q -34 -10 -32 -3" fill={wheatColor} />
          <path d="M-46 -1 Q -52 -7 -50 -12 Q -46 -10 -44 -3" fill={wheatColor} />
          <path d="M-22 1 Q -28 7 -26 12 Q -22 10 -20 3" fill={wheatColor} />
          <path d="M-34 1 Q -40 7 -38 12 Q -34 10 -32 3" fill={wheatColor} />
          <path d="M-46 1 Q -52 7 -50 12 Q -46 10 -44 3" fill={wheatColor} />

          {/* Right wheat branch */}
          <path d="M8 0 Q 35 -2 65 0" stroke={wheatColor} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M22 -1 Q 28 -7 26 -12 Q 22 -10 20 -3" fill={wheatColor} />
          <path d="M34 -1 Q 40 -7 38 -12 Q 34 -10 32 -3" fill={wheatColor} />
          <path d="M46 -1 Q 52 -7 50 -12 Q 46 -10 44 -3" fill={wheatColor} />
          <path d="M22 1 Q 28 7 26 12 Q 22 10 20 3" fill={wheatColor} />
          <path d="M34 1 Q 40 7 38 12 Q 34 10 32 3" fill={wheatColor} />
          <path d="M46 1 Q 52 7 50 12 Q 46 10 44 3" fill={wheatColor} />
        </g>

        {/* Lower Arch Motto: Simples, artesanal, irresistível. */}
        <path
          id="lowerMottoPath"
          d="M 50 225 Q 160 300 270 225"
          fill="none"
        />
        <text fill={textColor} style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: 'italic', fontSize: '15px' }}>
          <textPath href="#lowerMottoPath" startOffset="50%" textAnchor="middle">
            Simples, artesanal, irresistível.
          </textPath>
        </text>
      </svg>

      {showSubtitle && (
        <span className={`mt-1 font-serif italic text-xs tracking-wider ${isDark ? 'text-[#7A5B45]' : 'text-[#DECBB9]'}`}>
          Simples, artesanal, irresistível.
        </span>
      )}
    </div>
  );
};
