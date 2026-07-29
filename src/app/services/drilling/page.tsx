import DrillingServices from '@/components/DrillingServices';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Drilling & Workover Rigs — ALMATAR Syria',
  description: 'Onshore drilling rigs, workover operations, drilling fluids laboratory, frac storage tanks, and construction logistics in Syria.',
};

export default function DrillingPage() {
  return (
    <main className="min-h-screen bg-dark">
      <div className="bg-dark/60 py-10 border-b border-gold/20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <span className="font-oswald text-xs tracking-[0.3em] uppercase text-gold">RIGS & HEAVY EQUIPMENT</span>
          <h1 className="text-3xl md:text-5xl font-black font-montserrat text-gold-grad mt-1">
            DRILLING & WORKOVER SERVICES
          </h1>
        </div>
      </div>
      <DrillingServices />
      <Footer />
    </main>
  );
}
