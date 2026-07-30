import Link from 'next/link';
import { Phone, MapPin, Globe } from 'lucide-react';
import AlmatarLogo from './AlmatarLogo';

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[#b58c27] relative overflow-hidden" id="contact">
      <div className="container mx-auto px-6 md:px-12 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">
          
          {/* Company branding */}
          <div className="flex flex-col">
            <div className="mb-6">
              <AlmatarLogo size="lg" />
            </div>

            <p className="text-gray-300 text-sm leading-relaxed max-w-md mb-8">
              ALMATAR As a provider of oil and gas supplies and services in Syria supporting onshore oil operations in the region, Our vision is to build on our unparalleled reputation within the SYR OPCO and to expand further.
            </p>

            <div className="flex items-center gap-3 text-[#b58c27] text-sm font-montserrat font-bold tracking-wider">
              <Globe className="w-4 h-4" />
              <span>Syria – Damascus / Qamishli</span>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-[#141414] border border-[#b58c27] rounded-2xl p-8 md:p-10">
            <h3 className="font-montserrat text-xl font-bold text-[#b58c27] mb-6 tracking-wide">
              GET IN TOUCH
            </h3>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#b58c27]/10 border border-[#b58c27] flex items-center justify-center text-[#b58c27] shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-widest font-oswald mb-1">Location</div>
                  <div className="text-white font-medium text-sm md:text-base">Syria – Damascus/Qamishli</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#b58c27]/10 border border-[#b58c27] flex items-center justify-center text-[#b58c27] shrink-0 mt-1">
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

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400 font-inter">
          <div>
            © {new Date().getFullYear()} ALMATAR Integrated Oilfield & Projects Management. All rights reserved.
          </div>
          <div className="flex gap-6 flex-wrap justify-center font-bold">
            <Link href="/" className="hover:text-[#b58c27] transition-colors">Home</Link>
            <Link href="/about" className="hover:text-[#b58c27] transition-colors">About</Link>
            <Link href="/qhse" className="hover:text-[#b58c27] transition-colors">QHSE</Link>
            <Link href="/services" className="hover:text-[#b58c27] transition-colors">Services</Link>
            <Link href="/contact" className="hover:text-[#b58c27] transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
