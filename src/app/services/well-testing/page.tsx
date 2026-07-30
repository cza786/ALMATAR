import WellTesting from '@/components/WellTesting';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Surface Well Testing — ALMATAR Syria',
  description: 'Multiphase surface test separators, production flow testing, and flare stack management in Syria.',
};

export default function WellTestingPage() {
  return (
    <main className="min-h-screen bg-white text-[#0a0a0a]">
      <div className="bg-[#f8f9fa] py-10 border-b-2 border-[#a8812a]">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <span className="font-oswald text-xs tracking-[0.3em] uppercase text-[#a8812a] font-bold">SURFACE TESTING</span>
          <h1 className="text-3xl md:text-5xl font-black font-montserrat text-[#a8812a] mt-1 uppercase">
            SURFACE WELL TESTING
          </h1>
        </div>
      </div>
      <WellTesting />
      <Footer />
    </main>
  );
}
