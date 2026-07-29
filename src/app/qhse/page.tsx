import QHSESection from '@/components/QHSESection';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'QHSE Policy & Standards — ALMATAR Oilfield Services',
  description: 'Quality, Health, Safety, and Environment (QHSE) policies and operational safety standards of ALMATAR in Syria.',
};

export default function QHSEPage() {
  return (
    <main className="min-h-screen bg-dark">
      <div className="bg-dark/60 py-12 border-b border-gold/20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-4xl md:text-5xl font-black font-montserrat text-gold-grad mb-3">
            QHSE POLICY & STANDARDS
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
            Quality, Health, Safety, and Environmental Protection Commitment
          </p>
        </div>
      </div>
      <QHSESection />
      <Footer />
    </main>
  );
}
