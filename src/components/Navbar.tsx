'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import AlmatarLogo from './AlmatarLogo';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'QHSE', href: '/qhse' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 bg-white border-b transition-all duration-300 ${
        scrolled 
          ? 'py-3 border-[#a8812a] shadow-md' 
          : 'py-4 border-[#a8812a]/50'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Document-Exact Logo */}
        <Link href="/" className="flex items-center">
          <AlmatarLogo size="sm" />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-2 bg-[#f8f9fa] border border-[#a8812a] p-1.5 rounded-full shadow-inner">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-5 py-2 text-xs font-montserrat font-bold tracking-wider uppercase transition-colors duration-200 rounded-full ${
                  isActive ? 'bg-[#a8812a] text-black' : 'text-[#0a0a0a] hover:text-[#a8812a]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Solid Gold Action CTA Button */}
        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="inline-block bg-[#a8812a] hover:bg-[#7a5c1a] text-black font-montserrat font-bold text-xs tracking-wider uppercase px-6 py-3 rounded-full transition-colors duration-200 shadow-sm"
          >
            Get In Touch
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden relative z-10 text-[#a8812a] p-2 rounded-xl bg-[#f8f9fa] border border-[#a8812a] focus:outline-none"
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
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-white border-b border-[#a8812a] px-6 py-6 flex flex-col gap-3 shadow-lg"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-sm font-montserrat font-bold tracking-wider uppercase px-4 py-3 rounded-xl transition-colors ${
                    isActive 
                      ? 'bg-[#a8812a] text-black' 
                      : 'text-[#0a0a0a] hover:text-[#a8812a] hover:bg-[#f8f9fa]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block bg-[#a8812a] text-black text-center font-montserrat font-bold text-xs tracking-wider uppercase px-5 py-3.5 rounded-xl mt-2"
            >
              Get In Touch
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
