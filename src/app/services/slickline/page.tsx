import SlicklineServices from '@/components/SlicklineServices';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Slickline Services & Console Unit — ALMATAR Syria',
  description: 'Mechanical slickline operations, plug setting, BHP gauge deployment, and wellbore interventions in Syria.',
};

export default function SlicklinePage() {
  return (
    <main className="min-h-screen bg-dark">
      <div className="bg-dark/60 py-10 border-b border-gold/20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <span className="font-oswald text-xs tracking-[0.3em] uppercase text-gold">WELLBORE INTERVENTION</span>
          <h1 className="text-3xl md:text-5xl font-black font-montserrat text-gold-grad mt-1">
            SLICKLINE SERVICES
          </h1>
        </div>
      </div>
      <SlicklineServices />
      <Footer />
    </main>
  );
}
