import AboutSection from '@/components/AboutSection';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About ALMATAR — Onshore Oilfield Management Syria',
  description: 'Learn about ALMATAR Integrated Oilfield & Projects Management, leading provider of oil & gas onshore services in Damascus and Qamishli, Syria.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-dark">
      <div className="bg-dark/60 py-12 border-b border-gold/20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-4xl md:text-5xl font-black font-montserrat text-gold-grad mb-3">
            ABOUT ALMATAR
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
            Integrated Oilfield & Projects Management in Syria
          </p>
        </div>
      </div>
      <AboutSection />
      <Footer />
    </main>
  );
}
