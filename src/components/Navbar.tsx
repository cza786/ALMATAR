'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 400, damping: 30 });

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
    <>
      {/* Top Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gold-grad z-50 origin-left"
        style={{ scaleX }}
      />

      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-400 ${
          scrolled 
            ? 'py-3 bg-dark/95 backdrop-blur-2xl border-b border-gold/30 shadow-[0_15px_35px_rgba(0,0,0,0.9)]' 
            : 'py-5 bg-gradient-to-b from-dark/98 via-dark/75 to-transparent backdrop-blur-md border-b border-gold/15'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Brand Logo with Ambient Glow */}
          <Link href="/" className="flex items-center gap-3.5 group relative z-10">
            <div className="relative w-11 h-11 flex items-center justify-center">
              <svg viewBox="0 0 100 100" fill="none" className="w-full h-full transform group-hover:rotate-180 transition-transform duration-700 ease-out">
                <defs>
                  <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#b8860b"/>
                    <stop offset="50%" stopColor="#d4af37"/>
                    <stop offset="100%" stopColor="#f0d060"/>
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="46" stroke="url(#g1)" strokeWidth="1.8" fill="none" strokeDasharray="8 4" className="animate-[rotateRing_14s_linear_infinite] origin-center" />
                <circle cx="50" cy="50" r="38" stroke="url(#g1)" strokeWidth=".8" fill="none" opacity=".5"/>
                <path d="M50 16 L75 76 H62 L58 63 H42 L38 76 H25 L50 16Z" fill="url(#g1)"/>
                <line x1="44" y1="53" x2="56" y2="53" stroke="#0a0a0a" strokeWidth="3"/>
                <ellipse cx="50" cy="87" rx="5" ry="7" fill="url(#g1)"/>
                <path d="M50 79 Q56 84 56 87 Q56 94 50 94 Q44 94 44 87 Q44 84 50 79Z" fill="url(#g1)"/>
              </svg>
              <div className="absolute inset-0 rounded-full bg-gold/20 blur-md group-hover:bg-gold/40 group-hover:scale-125 transition-all duration-500 -z-10" />
            </div>
            <div>
              <div className="text-xl font-black tracking-widest text-gold-grad font-montserrat group-hover:brightness-125 transition-all">
                ALMATAR
              </div>
              <div className="text-[0.42rem] tracking-[0.2em] text-gray-400 uppercase hidden sm:block font-montserrat">
                Integrated Oilfield & Projects Management
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-black/50 border border-gold/25 p-1.5 rounded-full backdrop-blur-xl shadow-lg">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-5 py-2 text-xs font-montserrat font-bold tracking-wider uppercase transition-colors duration-300 ${
                    isActive ? 'text-black' : 'text-gray-300 hover:text-gold'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeTabPill"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute inset-0 bg-gold-grad rounded-full shadow-[0_0_18px_rgba(212,175,55,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Action CTA Button */}
          <div className="hidden lg:block">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/contact"
                className="relative inline-flex items-center justify-center p-0.5 overflow-hidden font-montserrat font-bold text-xs tracking-wider uppercase rounded-full group bg-gold-grad hover:brightness-110 transition-all duration-300 shadow-[0_4px_25px_rgba(212,175,55,0.4)]"
              >
                <span className="px-6 py-2.5 transition-all ease-in duration-150 bg-dark rounded-full group-hover:bg-opacity-0 text-gold group-hover:text-black">
                  Get In Touch
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden relative z-10 text-gold p-2.5 rounded-xl bg-black/50 border border-gold/30 focus:outline-none"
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
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="lg:hidden overflow-hidden bg-dark/98 border-b border-gold/30 px-6 py-6 flex flex-col gap-3 shadow-2xl backdrop-blur-2xl"
            >
              {navItems.map((item, idx) => {
                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block text-sm font-montserrat font-bold tracking-wider uppercase px-4 py-3 rounded-xl transition-all ${
                        isActive 
                          ? 'bg-gold-grad text-black shadow-md' 
                          : 'text-gray-300 hover:text-gold hover:bg-gold/10'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block bg-gold-grad text-black text-center font-montserrat font-bold text-xs tracking-wider uppercase px-5 py-3.5 rounded-xl mt-2 shadow-lg"
                >
                  Get In Touch
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
