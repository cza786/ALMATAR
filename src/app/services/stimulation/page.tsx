import Stimulation from '@/components/Stimulation';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Stimulation Pumping Services — ALMATAR Syria',
  description: 'High-pressure matrix acidizing, chemical stimulation pumping trucks, and reservoir treatment fleets in Syria.',
};

export default function StimulationPage() {
  return (
    <main className="min-h-screen bg-dark">
      <div className="bg-dark/60 py-10 border-b border-gold/20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <span className="font-oswald text-xs tracking-[0.3em] uppercase text-gold">RESERVOIR ENHANCEMENT</span>
          <h1 className="text-3xl md:text-5xl font-black font-montserrat text-gold-grad mt-1">
            STIMULATION PUMPING SERVICES
          </h1>
        </div>
      </div>
      <Stimulation />
      <Footer />
    </main>
  );
}
