import QHSESection from '@/components/QHSESection';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'QHSE Policy & Standards — ALMATAR Oilfield Services',
  description: 'Quality, Health, Safety, and Environment (QHSE) policies and operational safety standards of ALMATAR in Syria.',
};

export default function QHSEPage() {
  return (
    <main className="min-h-screen bg-white text-[#0a0a0a]">
      <div className="bg-[#f8f9fa] py-12 border-b-2 border-[#a8812a]">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-4xl md:text-5xl font-black font-montserrat text-[#a8812a] mb-3 uppercase">
            QHSE POLICY & STANDARDS
          </h1>
          <p className="text-[#3a3a3a] max-w-xl mx-auto text-sm md:text-base font-bold">
            Quality, Health, Safety, and Environmental Protection Commitment
          </p>
        </div>
      </div>
      <QHSESection />
      <Footer />
    </main>
  );
}
