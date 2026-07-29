import Link from 'next/link';
import { Phone, MapPin, Mail, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gold/20 relative overflow-hidden" id="contact">
      <div className="container mx-auto px-6 md:px-12 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">
          
          {/* Company branding */}
          <div className="flex flex-col">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative w-14 h-14">
                <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                  <defs>
                    <linearGradient id="gf" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#b8860b"/>
                      <stop offset="50%" stopColor="#d4af37"/>
                      <stop offset="100%" stopColor="#f0d060"/>
                    </linearGradient>
                  </defs>
                  <circle cx="50" cy="50" r="46" stroke="url(#gf)" strokeWidth="1.6" fill="none" strokeDasharray="8 4"/>
                  <path d="M50 16 L75 76 H62 L58 63 H42 L38 76 H25 L50 16Z" fill="url(#gf)"/>
                  <line x1="44" y1="53" x2="56" y2="53" stroke="#0a0a0a" strokeWidth="3"/>
                  <path d="M50 79 Q56 84 56 87 Q56 94 50 94 Q44 94 44 87 Q44 84 50 79Z" fill="url(#gf)"/>
                </svg>
              </div>
              <div>
                <div className="text-2xl font-black tracking-widest text-gold-grad font-montserrat">ALMATAR</div>
                <div className="text-[0.55rem] tracking-[0.2em] text-gray-400 uppercase">Integrated Oilfield & Projects Management</div>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed max-w-md mb-8">
              ALMATAR As a provider of oil and gas supplies and services in Syria supporting onshore oil operations in the region, Our vision is to build on our unparalleled reputation within the SYR and to expand further.
            </p>

            <div className="flex items-center gap-3 text-gold text-sm font-montserrat font-bold tracking-wider">
              <Globe className="w-4 h-4" />
              <span>Syria – Damascus / Qamishli</span>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-dark/80 border border-gold/20 rounded-2xl p-8 md:p-10">
            <h3 className="font-montserrat text-xl font-bold text-white mb-6 tracking-wide">
              GET IN TOUCH
            </h3>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-widest font-oswald mb-1">Location</div>
                  <div className="text-white font-medium text-sm md:text-base">Syria – Damascus/Qamishli</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0 mt-1">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-widest font-oswald mb-1">Phone & Mobile</div>
                  <div className="text-white font-medium text-sm md:text-base">Tel. No.: 0096352426915</div>
                  <div className="text-white font-medium text-sm md:text-base">Mob: 00963939822415</div>
                  <div className="text-white font-medium text-sm md:text-base">Mob: 00963931407723</div>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-inter">
          <div>
            © {new Date().getFullYear()} ALMATAR Integrated Oilfield & Projects Management. All rights reserved.
          </div>
          <div className="flex gap-6 flex-wrap justify-center">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <Link href="/about" className="hover:text-gold transition-colors">About</Link>
            <Link href="/qhse" className="hover:text-gold transition-colors">QHSE</Link>
            <Link href="/services" className="hover:text-gold transition-colors">Services</Link>
            <Link href="/contact" className="hover:text-gold transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
