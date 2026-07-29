import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { Phone, MapPin, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact ALMATAR — Damascus & Qamishli Offices',
  description: 'Get in touch with ALMATAR Integrated Oilfield & Projects Management offices in Syria (Damascus / Qamishli).',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-dark">
      <div className="bg-dark/60 py-12 border-b border-gold/20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-4xl md:text-5xl font-black font-montserrat text-gold-grad mb-3">
            CONTACT ALMATAR
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
            Reach out to our engineering management & field operations teams in Syria
          </p>
        </div>
      </div>

      <section className="py-20 bg-dark">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Regional Offices */}
            <div>
              <span className="font-oswald text-xs tracking-[0.3em] uppercase text-gold">REGIONAL LOCATIONS</span>
              <h2 className="text-3xl font-bold font-montserrat text-white mt-2 mb-8">
                Damascus & Qamishli Operations
              </h2>

              <div className="flex flex-col gap-8">
                <div className="bg-black/60 border border-gold/20 rounded-2xl p-8 hover:border-gold transition-colors">
                  <div className="flex items-center gap-3 text-gold font-montserrat font-bold text-lg mb-3">
                    <MapPin className="w-5 h-5" />
                    <span>Headquarters & Regional Offices</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    ALMATAR Integrated Oilfield & Projects Management<br />
                    Syria – Damascus / Qamishli
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gold">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Licensed Onshore Service Provider in Syria</span>
                  </div>
                </div>

                <div className="bg-black/60 border border-gold/20 rounded-2xl p-8 hover:border-gold transition-colors">
                  <div className="flex items-center gap-3 text-gold font-montserrat font-bold text-lg mb-4">
                    <Phone className="w-5 h-5" />
                    <span>Direct Phone Numbers</span>
                  </div>
                  <div className="flex flex-col gap-2 text-sm text-gray-300">
                    <div><strong className="text-white">Telephone:</strong> 0096352426915</div>
                    <div><strong className="text-white">Mobile 1:</strong> 00963939822415</div>
                    <div><strong className="text-white">Mobile 2:</strong> 00963931407723</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="bg-black/80 border border-gold/30 rounded-2xl p-8 md:p-10 shadow-2xl">
              <h3 className="text-2xl font-bold font-montserrat text-white mb-2">
                Send an Inquiry
              </h3>
              <p className="text-gray-400 text-xs mb-8">
                Fill out the form below to request equipment availability or operational support.
              </p>

              <ContactForm />
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
