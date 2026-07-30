'use client';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
}

export default function AlmatarLogo({ size = 'md', showSubtitle = true, className = '' }: LogoProps) {
  const sizeMap = {
    sm: { icon: 'w-8 h-8', title: 'text-base', sub: 'text-[0.38rem]' },
    md: { icon: 'w-11 h-11', title: 'text-xl', sub: 'text-[0.42rem]' },
    lg: { icon: 'w-16 h-16', title: 'text-3xl', sub: 'text-[0.55rem]' },
    xl: { icon: 'w-24 h-24', title: 'text-4xl', sub: 'text-[0.7rem]' },
  };

  const { icon, title, sub } = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Official ALMATAR Symbol: Gold Arch Ring + Dual-Tone Chevron + Oil Droplet */}
      <div className={`relative ${icon} flex-shrink-0`}>
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          {/* Outer Golden Arch Ring */}
          <path
            d="M 18 56 A 40 40 0 1 1 82 56"
            stroke="#b58c27"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Inner Accent Ring */}
          <path
            d="M 24 56 A 34 34 0 1 1 76 56"
            stroke="#d4af37"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />

          {/* Left Arm of Chevron 'A' (Gold) */}
          <path
            d="M 50 16 L 24 74 H 39 L 50 48 Z"
            fill="#b58c27"
          />

          {/* Right Arm of Chevron 'A' (Dark Charcoal) */}
          <path
            d="M 50 16 L 76 74 H 61 L 50 48 Z"
            fill="#262626"
          />

          {/* Center Oil Droplet */}
          <path
            d="M 50 56 C 45 64 43 69 43 74 C 43 78 46 81 50 81 C 54 81 57 78 57 74 C 57 69 55 64 50 56 Z"
            fill="#0a0a0a"
            stroke="#b58c27"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* Official ALMATAR Typography */}
      <div className="flex flex-col">
        <div className={`font-montserrat font-black tracking-widest text-[#b58c27] leading-none ${title}`}>
          ALMATAR
        </div>
        {showSubtitle && (
          <div className={`font-montserrat tracking-[0.2em] text-gray-300 uppercase font-bold mt-1 ${sub}`}>
            INTEGRATED OILFIELD & PROJECTS MANAGEMENT
          </div>
        )}
      </div>
    </div>
  );
}
