import WellheadServices from '@/components/WellheadServices';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Wellhead & Valve Maintenance — ALMATAR Syria',
  description: 'API-certified wellhead installation, valve pressure testing, field maintenance, and Christmas tree maintenance in Syria.',
};

export default function WellheadPage() {
  return (
    <main className="min-h-screen bg-dark">
      <div className="bg-dark/60 py-10 border-b border-gold/20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <span className="font-oswald text-xs tracking-[0.3em] uppercase text-gold">WELL INTEGRITY & MAINTENANCE</span>
          <h1 className="text-3xl md:text-5xl font-black font-montserrat text-gold-grad mt-1">
            WELLHEAD & VALVE MAINTENANCE
          </h1>
        </div>
      </div>
      <WellheadServices />
      <Footer />
    </main>
  );
}
