import DrillingServices from '@/components/DrillingServices';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Drilling & Workover Rigs — ALMATAR Syria',
  description: 'Onshore drilling rigs, workover fleets, directional drilling, cementing, and logistics services in Syria.',
};

export default function DrillingPage() {
  return (
    <main className="min-h-screen bg-white text-[#0a0a0a]">
      <div className="bg-[#f8f9fa] py-10 border-b-2 border-[#a8812a]">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <span className="font-oswald text-xs tracking-[0.3em] uppercase text-[#a8812a] font-bold">RIG FLEET & ENGINEERING</span>
          <h1 className="text-3xl md:text-5xl font-black font-montserrat text-[#a8812a] mt-1 uppercase">
            DRILLING & WORKOVER SERVICES
          </h1>
        </div>
      </div>
      <DrillingServices />
      <Footer />
    </main>
  );
}
