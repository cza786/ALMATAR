import NitrogenPumping from '@/components/NitrogenPumping';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nitrogen Pumping Services — ALMATAR Syria',
  description: 'High-pressure liquid nitrogen conversion and pumping skid units for pipeline purging, well unloading, and stimulation in Syria.',
};

export default function NitrogenPage() {
  return (
    <main className="min-h-screen bg-dark">
      <div className="bg-dark/60 py-10 border-b border-gold/20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <span className="font-oswald text-xs tracking-[0.3em] uppercase text-gold">ONSHORE WELL SERVICES</span>
          <h1 className="text-3xl md:text-5xl font-black font-montserrat text-gold-grad mt-1">
            NITROGEN PUMPING SERVICES
          </h1>
        </div>
      </div>
      <NitrogenPumping />
      <Footer />
    </main>
  );
}
