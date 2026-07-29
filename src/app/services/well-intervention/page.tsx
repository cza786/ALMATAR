import WellIntervention from '@/components/WellIntervention';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Well Intervention Operations — ALMATAR Syria',
  description: 'Comprehensive production enhancement, fishing, and well integrity restoration operations in Syria.',
};

export default function WellInterventionPage() {
  return (
    <main className="min-h-screen bg-dark">
      <div className="bg-dark/60 py-10 border-b border-gold/20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <span className="font-oswald text-xs tracking-[0.3em] uppercase text-gold">FIELD OPERATIONS</span>
          <h1 className="text-3xl md:text-5xl font-black font-montserrat text-gold-grad mt-1">
            WELL INTERVENTION SERVICES
          </h1>
        </div>
      </div>
      <WellIntervention />
      <Footer />
    </main>
  );
}
