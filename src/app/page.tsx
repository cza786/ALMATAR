'use client';

import { motion } from 'framer-motion';
import AboutSection from '@/components/AboutSection';
import QHSESection from '@/components/QHSESection';
import ServicesOverview from '@/components/ServicesOverview';
import WellIntervention from '@/components/WellIntervention';
import CoiledTubing from '@/components/CoiledTubing';
import Stimulation from '@/components/Stimulation';
import NitrogenPumping from '@/components/NitrogenPumping';
import WellheadServices from '@/components/WellheadServices';
import SlicklineServices from '@/components/SlicklineServices';
import WellTesting from '@/components/WellTesting';
import DrillingServices from '@/components/DrillingServices';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="flex-1 bg-dark">
      {/* Sticky Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 py-4 px-6 md:px-12 flex justify-between items-center bg-dark/90 backdrop-blur-md border-b border-gold/20">
        <div className="flex items-center gap-3">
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
            <div className="text-xl font-black tracking-widest text-gold-grad font-montserrat">ALMATAR</div>
            <div className="text-[0.45rem] tracking-[0.18em] text-gray-400 uppercase hidden sm:block">Integrated Oilfield & Projects Management</div>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8 text-xs font-montserrat font-bold tracking-wider text-gray-300 uppercase">
          <a href="#about" className="hover:text-gold transition-colors">About</a>
          <a href="#qhse" className="hover:text-gold transition-colors">QHSE</a>
          <a href="#services" className="hover:text-gold transition-colors">Services</a>
          <a href="#coiled-tubing" className="hover:text-gold transition-colors">Coiled Tubing</a>
          <a href="#nitrogen" className="hover:text-gold transition-colors">Nitrogen</a>
          <a href="#wellhead" className="hover:text-gold transition-colors">Wellhead</a>
          <a href="#slickline" className="hover:text-gold transition-colors">Slickline</a>
          <a href="#drilling" className="hover:text-gold transition-colors">Drilling</a>
        </div>

        <a href="#contact" className="bg-gold-grad text-black font-montserrat font-bold text-xs tracking-wider uppercase px-5 py-2.5 rounded hover:brightness-110 transition-all">
          Contact
        </a>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden" id="home">
        {/* Real Uploaded Hero Image */}
        <div className="absolute inset-0 bg-[url('/images/hero-oilfield-sunset.jpg')] bg-cover bg-center animate-[kenBurns_22s_ease-in-out_infinite] brightness-[0.45]"></div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,.85)_0%,rgba(184,134,11,.12)_45%,rgba(0,0,0,.90)_100%)] bg-[length:200%_200%] animate-[gradShift_10s_ease_infinite]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,.75)_100%)]"></div>
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5 after:content-[''] after:absolute after:left-0 after:right-0 after:h-[3px] after:bg-gold after:animate-[scanLine_6s_ease-in-out_infinite]"></div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-14 h-[2px] bg-gold-grad"></div>
              <span className="font-oswald text-sm tracking-[0.4em] uppercase text-gold">Syria — Damascus & Qamishli</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="font-montserrat text-4xl md:text-6xl lg:text-[5.8rem] font-black leading-[1.03] mb-6"
            >
              <span className="text-gold-grad">Integrated</span><br />
              Oilfield &<br />
              Projects Management
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="text-white/90 text-base md:text-lg max-w-xl leading-relaxed mb-12 drop-shadow-md"
            >
              ALMATAR delivers specialized onshore oilfield & gas services in Syria (Damascus / Qamishli) through technical collaboration with internationally reputed organizations — state-of-the-art equipment, expert teams, zero compromise on quality.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="flex gap-6 flex-wrap"
            >
              <a href="#services" className="bg-gold-grad text-black font-montserrat font-bold text-sm tracking-wider uppercase px-8 py-4 rounded hover:-translate-y-1 transition-transform shadow-[0_16px_40px_rgba(212,175,55,0.45)]">
                Explore Services
              </a>
              <a href="#contact" className="border-2 border-gold text-gold font-montserrat font-bold text-sm tracking-wider uppercase px-8 py-4 rounded hover:bg-gold hover:text-black transition-all hover:-translate-y-1">
                Contact Us
              </a>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Sections assembled from PDF Brochure with real images */}
      <AboutSection />
      <QHSESection />
      <ServicesOverview />
      <WellIntervention />
      <CoiledTubing />
      <Stimulation />
      <NitrogenPumping />
      <WellheadServices />
      <SlicklineServices />
      <WellTesting />
      <DrillingServices />
      <Footer />
    </main>
  );
}
