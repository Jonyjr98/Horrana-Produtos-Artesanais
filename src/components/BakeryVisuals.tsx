import React from 'react';

interface BakeryVisualProps {
  type: 'hero' | 'bread' | 'stuffed' | 'croissant' | 'cake' | 'basket' | 'levain';
  className?: string;
  subtleLabel?: string;
}

export const BakeryVisual: React.FC<BakeryVisualProps> = ({ type, className = '', subtleLabel }) => {
  return (
    <div className={`relative overflow-hidden flex items-center justify-center select-none ${className}`}>
      {type === 'hero' && (
        <div className="w-full h-full relative bg-gradient-to-br from-[#2F1F17] via-[#422B1E] to-[#1E130D] flex items-center justify-center p-8">
          {/* Subtle warm glow background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(214,142,75,0.25),transparent_70%)]" />
          
          {/* Decorative flour dust speckles */}
          <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#FFF_1px,transparent_1px)] [background-size:24px_24px]" />

          {/* Central Artisanal Sourdough Composition */}
          <svg viewBox="0 0 600 400" className="w-full h-full max-w-lg drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Wooden Board Shadow */}
            <ellipse cx="300" cy="340" rx="240" ry="32" fill="#130B07" fillOpacity="0.8" filter="blur(10px)" />
            
            {/* Rustic Board */}
            <rect x="70" y="310" width="460" height="24" rx="6" fill="#5A3A25" stroke="#7A5236" strokeWidth="2" />
            <line x1="120" y1="318" x2="480" y2="318" stroke="#442818" strokeWidth="2" strokeDasharray="30 15" opacity="0.6" />

            {/* Sourdough Boule Body */}
            <path
              d="M130 310 C 130 200, 200 130, 300 130 C 400 130, 470 200, 470 310 Z"
              fill="url(#crustGrad)"
              stroke="#543118"
              strokeWidth="3"
            />

            {/* Caramelized blistered crust texture */}
            <path
              d="M170 300 C 180 230, 230 160, 300 155 C 380 155, 420 220, 435 300 Z"
              fill="url(#crustHighlight)"
              opacity="0.9"
            />

            {/* Artisanal Ear Scoring (Grigne) */}
            <path
              d="M210 240 Q 280 170 370 220"
              stroke="#F2E6D5"
              strokeWidth="9"
              strokeLinecap="round"
              filter="drop-shadow(0px 3px 6px rgba(45,24,11,0.7))"
            />
            <path
              d="M212 240 Q 280 174 368 220"
              stroke="#FFF8EE"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Flour dusting stencil on top of bread */}
            <path
              d="M240 185 Q 260 165 290 175"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeDasharray="4 3"
              opacity="0.75"
            />
            <path
              d="M310 175 Q 340 168 360 185"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeDasharray="4 3"
              opacity="0.75"
            />
            <path
              d="M225 210 Q 250 200 270 215"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeDasharray="3 2"
              opacity="0.6"
            />

            {/* Knife slice section showing airy open crumb (aerated alveoli) */}
            <g transform="translate(370, 230)">
              <ellipse cx="60" cy="50" rx="45" ry="30" fill="#FBF8F1" stroke="#8A5129" strokeWidth="2" />
              {/* Crumb pockets (alveolos de fermentação longa) */}
              <ellipse cx="45" cy="45" rx="7" ry="11" fill="#E8DEC9" />
              <ellipse cx="70" cy="40" rx="9" ry="6" fill="#E8DEC9" />
              <ellipse cx="60" cy="62" rx="10" ry="7" fill="#E8DEC9" />
              <ellipse cx="85" cy="55" rx="5" ry="8" fill="#E8DEC9" />
              <ellipse cx="40" cy="60" rx="4" ry="5" fill="#E8DEC9" />
            </g>

            {/* Wheat stalks on side */}
            <g opacity="0.8" transform="translate(80, 260) rotate(-25)">
              <line x1="20" y1="60" x2="20" y2="0" stroke="#C9A068" strokeWidth="2.5" />
              <ellipse cx="14" cy="20" rx="4" ry="8" transform="rotate(-30 14 20)" fill="#D4AF77" />
              <ellipse cx="26" cy="18" rx="4" ry="8" transform="rotate(30 26 18)" fill="#D4AF77" />
              <ellipse cx="14" cy="35" rx="4" ry="8" transform="rotate(-30 14 35)" fill="#D4AF77" />
              <ellipse cx="26" cy="33" rx="4" ry="8" transform="rotate(30 26 33)" fill="#D4AF77" />
            </g>

            {/* Gradients */}
            <defs>
              <radialGradient id="crustGrad" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#C97834" />
                <stop offset="50%" stopColor="#8A4A1C" />
                <stop offset="85%" stopColor="#5E3113" />
                <stop offset="100%" stopColor="#3B1C08" />
              </radialGradient>
              <linearGradient id="crustHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#E29D52" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#7E4117" stopOpacity="0.9" />
              </linearGradient>
            </defs>
          </svg>

          {subtleLabel && (
            <div className="absolute bottom-4 left-6 text-xs text-[#EAD8C7] tracking-widest uppercase opacity-85">
              {subtleLabel}
            </div>
          )}
        </div>
      )}

      {type === 'bread' && (
        <div className="w-full h-full bg-gradient-to-b from-[#F9F5EE] via-[#F2EADB] to-[#E5D7C2] flex items-center justify-center p-6">
          <svg viewBox="0 0 200 160" className="w-36 h-28 drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="100" cy="138" rx="75" ry="12" fill="#784E2D" fillOpacity="0.2" />
            {/* Bread shape */}
            <path
              d="M35 130 C 35 75, 65 45, 100 45 C 135 45, 165 75, 165 130 Z"
              fill="url(#breadGrad)"
              stroke="#5C3316"
              strokeWidth="2"
            />
            {/* Scoring marks */}
            <path d="M65 95 Q 100 70 135 90" stroke="#FFF7EC" strokeWidth="4" strokeLinecap="round" />
            <path d="M75 118 Q 100 100 130 114" stroke="#FFF7EC" strokeWidth="3" strokeLinecap="round" />
            <path d="M80 68 Q 100 56 120 64" stroke="#FDEED7" strokeWidth="2.5" strokeDasharray="3 2" />
            <defs>
              <linearGradient id="breadGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#C97834" />
                <stop offset="60%" stopColor="#8C491A" />
                <stop offset="100%" stopColor="#5E2F0E" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )}

      {(type === 'stuffed' || type === 'croissant') && (
        <div className="w-full h-full bg-gradient-to-b from-[#FFF7ED] via-[#FCE8D5] to-[#F3D5BC] flex items-center justify-center p-6">
          <svg viewBox="0 0 200 160" className="w-36 h-28 drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="100" cy="136" rx="72" ry="12" fill="#784E2D" fillOpacity="0.22" />
            {/* Stuffed artisanal bread roll / batard */}
            <path
              d="M32 115 C 30 75, 60 52, 100 52 C 140 52, 170 75, 168 115 C 160 132, 40 132, 32 115 Z"
              fill="url(#stuffedGrad)"
              stroke="#6B3714"
              strokeWidth="2.5"
            />
            {/* Slashes / cortes decorativos */}
            <path d="M55 72 Q 70 95 65 118" stroke="#FFE7C4" strokeWidth="3" strokeLinecap="round" />
            <path d="M90 64 Q 105 92 100 120" stroke="#FFE7C4" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M125 72 Q 140 95 135 118" stroke="#FFE7C4" strokeWidth="3" strokeLinecap="round" />
            {/* Filling visible peek / queijo dourado tostado */}
            <circle cx="95" cy="85" r="4.5" fill="#E88F2A" />
            <circle cx="102" cy="98" r="4" fill="#C93B2B" />
            <circle cx="130" cy="92" r="3.5" fill="#E88F2A" />
            <defs>
              <linearGradient id="stuffedGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#DF9341" />
                <stop offset="65%" stopColor="#B25F1D" />
                <stop offset="100%" stopColor="#7E3A0E" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )}

      {type === 'cake' && (
        <div className="w-full h-full bg-gradient-to-b from-[#FBF2EA] via-[#F4E4D3] to-[#E6CFB8] flex items-center justify-center p-6">
          <svg viewBox="0 0 200 160" className="w-36 h-28 drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="100" cy="135" rx="65" ry="10" fill="#784E2D" fillOpacity="0.2" />
            {/* Cake bottom layer */}
            <path d="M45 90 L45 125 Q 100 145 155 125 L155 90 Q 100 110 45 90 Z" fill="#D97A2E" stroke="#7A3D13" strokeWidth="1.5" />
            {/* Cake top */}
            <ellipse cx="100" cy="90" rx="55" ry="20" fill="#E68A3D" stroke="#7A3D13" strokeWidth="1.5" />
            {/* Chocolate ganache drip */}
            <path d="M45 90 Q 70 115 85 96 Q 105 120 125 94 Q 140 118 155 90 Q 100 110 45 90 Z" fill="#3D1F12" />
            <ellipse cx="100" cy="88" rx="52" ry="18" fill="#4B2818" />
            <path d="M70 85 Q 100 78 130 84" stroke="#874728" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          </svg>
        </div>
      )}

      {type === 'basket' && (
        <div className="w-full h-full bg-gradient-to-b from-[#F7EFE4] via-[#EBDEC8] to-[#DEC6A7] flex items-center justify-center p-6">
          <svg viewBox="0 0 200 160" className="w-36 h-28 drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="100" cy="136" rx="68" ry="10" fill="#6B4121" fillOpacity="0.2" />
            {/* Woven Basket body */}
            <path d="M45 80 L60 130 Q 100 142 140 130 L155 80 Q 100 90 45 80 Z" fill="#9E683A" stroke="#5E381A" strokeWidth="2" />
            {/* Weave lines */}
            <path d="M53 105 Q 100 115 147 105" stroke="#7A4C26" strokeWidth="2" strokeDasharray="6 4" />
            <line x1="75" y1="83" x2="80" y2="132" stroke="#7A4C26" strokeWidth="2" />
            <line x1="100" y1="85" x2="100" y2="135" stroke="#7A4C26" strokeWidth="2" />
            <line x1="125" y1="83" x2="120" y2="132" stroke="#7A4C26" strokeWidth="2" />
            {/* Contents poking out */}
            {/* Baguette */}
            <path d="M60 90 L85 45 Q 92 42 96 50 L75 90 Z" fill="#C97834" stroke="#7E4717" strokeWidth="1.5" />
            {/* Croissant */}
            <ellipse cx="120" cy="70" rx="22" ry="14" fill="#D98A28" stroke="#87470E" strokeWidth="1.5" transform="rotate(15 120 70)" />
            {/* Jar */}
            <rect x="90" y="60" width="22" height="25" rx="3" fill="#8F3228" stroke="#541B15" strokeWidth="1" />
            <rect x="88" y="56" width="26" height="5" rx="2" fill="#E6D2B5" stroke="#664928" strokeWidth="1" />
          </svg>
        </div>
      )}

      {type === 'levain' && (
        <div className="w-full h-full bg-gradient-to-br from-[#2D1B11] to-[#1A0E08] flex items-center justify-center p-6 text-amber-200">
          <svg viewBox="0 0 160 160" className="w-32 h-32" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Glass Weck Jar */}
            <rect x="45" y="45" width="70" height="90" rx="10" fill="#FFFFFF" fillOpacity="0.08" stroke="#E6BE8A" strokeWidth="2" />
            <rect x="40" y="38" width="80" height="8" rx="3" fill="#A87547" stroke="#E6BE8A" strokeWidth="1.5" />
            {/* Bubbling Levain inside */}
            <path d="M47 80 Q 80 72 113 80 L113 130 Q 80 136 47 130 Z" fill="#EAD9BA" fillOpacity="0.85" />
            <circle cx="65" cy="95" r="4" fill="#C9B18B" />
            <circle cx="85" cy="90" r="5" fill="#C9B18B" />
            <circle cx="75" cy="110" r="6" fill="#C9B18B" />
            <circle cx="95" cy="105" r="4" fill="#C9B18B" />
            {/* Elastic band marker */}
            <line x1="44" y1="100" x2="116" y2="100" stroke="#C44633" strokeWidth="3" />
          </svg>
        </div>
      )}
    </div>
  );
};
