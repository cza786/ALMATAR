import WellTesting from '@/components/WellTesting';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Well Testing & Separators — ALMATAR Syria',
  description: 'Multiphase surface test separators, flare stack manifolds, and real-time production flow rate testing in Syria.',
};

export default function WellTestingPage() {
  return (
    <main className="min-h-screen bg-dark">
      <div className="bg-dark/60 py-10 border-b border-gold/20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <span className="font-oswald text-xs tracking-[0.3em] uppercase text-gold">PRODUCTION EVALUATION</span>
          <h1 className="text-3xl md:text-5xl font-black font-montserrat text-gold-grad mt-1">
            WELL TESTING SERVICES
          </h1>
        </div>
      </div>
      <WellTesting />
      <Footer />
    </main>
  );
}
