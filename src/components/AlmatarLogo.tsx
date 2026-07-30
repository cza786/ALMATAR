'use client';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
}

export default function AlmatarLogo({ size = 'md', showSubtitle = true, className = '' }: LogoProps) {
  const sizeMap = {
    sm: { icon: 'w-10 h-10', title: 'text-lg', sub: 'text-[0.4rem]' },
    md: { icon: 'w-14 h-14', title: 'text-2xl', sub: 'text-[0.48rem]' },
    lg: { icon: 'w-20 h-20', title: 'text-4xl', sub: 'text-[0.62rem]' },
    xl: { icon: 'w-28 h-28', title: 'text-5xl', sub: 'text-[0.75rem]' },
  };

  const { icon, title, sub } = sizeMap[size];

  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      {/* Official ALMATAR Emblem matching the exact document logo */}
      <div className={`relative ${icon} mb-1 flex-shrink-0`}>
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          {/* Outer Golden Metallic Arch Ring */}
          <path
            d="M 20 60 A 38 38 0 1 1 80 60"
            stroke="#a8812a"
            strokeWidth="5.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 25 60 A 32 32 0 1 1 75 60"
            stroke="#c89e2b"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />

          {/* Left Arm of Chevron 'A' (Gold) */}
          <path
            d="M 50 14 L 22 76 H 37 L 50 46 Z"
            fill="#a8812a"
          />

          {/* Right Arm of Chevron 'A' (Metallic Charcoal) */}
          <path
            d="M 50 14 L 78 76 H 63 L 50 46 Z"
            fill="#333333"
          />

          {/* Center Black Oil Droplet */}
          <path
            d="M 50 54 C 44 63 42 68 42 73 C 42 77.5 45.5 81 50 81 C 54.5 81 58 77.5 58 73 C 58 68 56 63 50 54 Z"
            fill="#0a0a0a"
            stroke="#a8812a"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Official ALMATAR Stylized Typography */}
      <div className="flex flex-col items-center">
        <div className={`font-montserrat font-black tracking-[0.2em] text-[#2c2c2c] leading-none flex items-center gap-0.5 ${title}`}>
          <span>A</span>
          <span>L</span>
          <span>M</span>
          <span>A</span>
          <span className="relative text-[#a8812a]">
            T
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#a8812a] rotate-45" />
          </span>
          <span>A</span>
          <span>R</span>
        </div>

        {/* Golden Underline Bar with Center Diamond */}
        <div className="w-full flex items-center justify-center gap-1 my-1">
          <div className="h-[1.5px] bg-[#a8812a] flex-1" />
          <div className="w-1.5 h-1.5 bg-[#a8812a] rotate-45" />
          <div className="h-[1.5px] bg-[#a8812a] flex-1" />
        </div>

        {showSubtitle && (
          <div className={`font-montserrat tracking-[0.22em] text-[#3a3a3a] font-black uppercase ${sub}`}>
            INTEGRATED OILFIELD & PROJECTS MANAGEMENT
          </div>
        )}
      </div>
    </div>
  );
}
