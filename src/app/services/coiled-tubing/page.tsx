import CoiledTubing from '@/components/CoiledTubing';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Coiled Tubing Services — ALMATAR Syria',
  description: 'High-pressure continuous coiled tubing units for well cleanout, nitrogen lifting, matrix acidizing, and well stimulation operations in Syria.',
};

export default function CoiledTubingPage() {
  return (
    <main className="min-h-screen bg-dark">
      <div className="bg-dark/60 py-10 border-b border-gold/20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <span className="font-oswald text-xs tracking-[0.3em] uppercase text-gold">ONSHORE WELL SERVICES</span>
          <h1 className="text-3xl md:text-5xl font-black font-montserrat text-gold-grad mt-1">
            COILED TUBING SERVICES
          </h1>
        </div>
      </div>
      <CoiledTubing />
      <Footer />
    </main>
  );
}
