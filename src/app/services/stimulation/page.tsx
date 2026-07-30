import Stimulation from '@/components/Stimulation';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Stimulation Pumping Services — ALMATAR Syria',
  description: 'High-volume matrix acidizing, chemical stimulation, and high pressure pumping fleets in Syria.',
};

export default function StimulationPage() {
  return (
    <main className="min-h-screen bg-white text-[#0a0a0a]">
      <div className="bg-[#f8f9fa] py-10 border-b-2 border-[#a8812a]">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <span className="font-oswald text-xs tracking-[0.3em] uppercase text-[#a8812a] font-bold">RESERVOIR STIMULATION</span>
          <h1 className="text-3xl md:text-5xl font-black font-montserrat text-[#a8812a] mt-1 uppercase">
            HIGH PRESSURE STIMULATION
          </h1>
        </div>
      </div>
      <Stimulation />
      <Footer />
    </main>
  );
}
