import AboutSection from '@/components/AboutSection';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About ALMATAR — Onshore Oilfield Management Syria',
  description: 'Learn about ALMATAR Integrated Oilfield & Projects Management, leading provider of oil & gas onshore services in Damascus and Qamishli, Syria.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#0a0a0a]">
      <div className="bg-[#f8f9fa] py-12 border-b-2 border-[#a8812a]">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-4xl md:text-5xl font-black font-montserrat text-[#a8812a] mb-3 uppercase">
            ABOUT ALMATAR
          </h1>
          <p className="text-[#3a3a3a] max-w-xl mx-auto text-sm md:text-base font-bold">
            Integrated Oilfield & Projects Management in Syria
          </p>
        </div>
      </div>
      <AboutSection />
      <Footer />
    </main>
  );
}
