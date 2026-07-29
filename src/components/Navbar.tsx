'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'QHSE', href: '/qhse' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-4 px-6 md:px-12 flex justify-between items-center bg-dark/95 backdrop-blur-md border-b border-gold/20">
      {/* Brand Logo */}
      <Link href="/" className="flex items-center gap-3 group">
        <div className="relative w-10 h-10">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-[float_5s_ease-in-out_infinite]">
            <defs>
              <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#b8860b"/>
                <stop offset="50%" stopColor="#d4af37"/>
                <stop offset="100%" stopColor="#f0d060"/>
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="46" stroke="url(#g1)" strokeWidth="1.6" fill="none" strokeDasharray="8 4" className="animate-[rotateRing_12s_linear_infinite] origin-center" />
            <circle cx="50" cy="50" r="38" stroke="url(#g1)" strokeWidth=".8" fill="none" opacity=".45"/>
            <path d="M50 16 L75 76 H62 L58 63 H42 L38 76 H25 L50 16Z" fill="url(#g1)"/>
            <line x1="44" y1="53" x2="56" y2="53" stroke="#0a0a0a" strokeWidth="3"/>
            <ellipse cx="50" cy="87" rx="5" ry="7" fill="url(#g1)"/>
            <path d="M50 79 Q56 84 56 87 Q56 94 50 94 Q44 94 44 87 Q44 84 50 79Z" fill="url(#g1)"/>
          </svg>
        </div>
        <div>
          <div className="text-xl font-black tracking-widest text-gold-grad font-montserrat group-hover:brightness-125 transition-all">
            ALMATAR
          </div>
          <div className="text-[0.45rem] tracking-[0.18em] text-gray-400 uppercase hidden sm:block">
            Integrated Oilfield & Projects Management
          </div>
        </div>
      </Link>

      {/* Desktop Navigation Links */}
      <div className="hidden lg:flex items-center gap-8 text-xs font-montserrat font-bold tracking-wider uppercase">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors py-1 border-b-2 ${
                isActive
                  ? 'text-gold border-gold'
                  : 'text-gray-300 border-transparent hover:text-gold'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* Action CTA Button */}
      <div className="hidden lg:block">
        <Link
          href="/contact"
          className="bg-gold-grad text-black font-montserrat font-bold text-xs tracking-wider uppercase px-5 py-2.5 rounded hover:brightness-110 transition-all shadow-[0_4px_20px_rgba(212,175,55,0.3)]"
        >
          Contact Us
        </Link>
      </div>

      {/* Mobile Hamburger Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden text-gold p-2 focus:outline-none"
        aria-label="Toggle Navigation Menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {mobileMenuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-dark/98 border-b border-gold/20 px-6 py-6 flex flex-col gap-4 shadow-2xl backdrop-blur-xl">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-montserrat font-bold tracking-wider uppercase py-2 ${
                  isActive ? 'text-gold' : 'text-gray-300 hover:text-gold'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-gold-grad text-black text-center font-montserrat font-bold text-xs tracking-wider uppercase px-5 py-3 rounded mt-2"
          >
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
}
