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
    <main className="min-h-screen bg-white text-[#0a0a0a]">
      <div className="bg-[#f8f9fa] py-12 border-b-2 border-[#a8812a]">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-4xl md:text-5xl font-black font-montserrat text-[#a8812a] mb-3 uppercase">
            CONTACT ALMATAR
          </h1>
          <p className="text-[#3a3a3a] max-w-xl mx-auto text-sm md:text-base font-bold">
            Reach out to our engineering management & field operations teams in Syria
          </p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Regional Offices */}
            <div>
              <span className="font-oswald text-xs tracking-[0.3em] uppercase text-[#a8812a] font-bold">REGIONAL LOCATIONS</span>
              <h2 className="text-3xl font-bold font-montserrat text-[#0a0a0a] mt-2 mb-8">
                Damascus & Qamishli Operations
              </h2>

              <div className="flex flex-col gap-8">
                <div className="bg-[#f8f9fa] border-2 border-[#a8812a] rounded-2xl p-8 hover:border-[#7a5c1a] transition-colors shadow-sm">
                  <div className="flex items-center gap-3 text-[#a8812a] font-montserrat font-bold text-lg mb-3">
                    <MapPin className="w-5 h-5" />
                    <span>Headquarters & Regional Offices</span>
                  </div>
                  <p className="text-[#0a0a0a] font-bold text-sm leading-relaxed mb-4">
                    ALMATAR Integrated Oilfield & Projects Management<br />
                    Syria – Damascus / Qamishli
                  </p>
                  <div className="flex items-center gap-2 text-xs text-[#a8812a] font-bold">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Licensed Onshore Service Provider in Syria</span>
                  </div>
                </div>

                <div className="bg-[#f8f9fa] border-2 border-[#a8812a] rounded-2xl p-8 hover:border-[#7a5c1a] transition-colors shadow-sm">
                  <div className="flex items-center gap-3 text-[#a8812a] font-montserrat font-bold text-lg mb-4">
                    <Phone className="w-5 h-5" />
                    <span>Direct Phone Numbers</span>
                  </div>
                  <div className="flex flex-col gap-2 text-sm text-[#0a0a0a]">
                    <div><strong className="text-[#a8812a]">Telephone:</strong> 0096352426915</div>
                    <div><strong className="text-[#a8812a]">Mobile 1:</strong> 00963939822415</div>
                    <div><strong className="text-[#a8812a]">Mobile 2:</strong> 00963931407723</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="bg-[#f8f9fa] border-2 border-[#a8812a] rounded-2xl p-8 md:p-10 shadow-md">
              <h3 className="text-2xl font-bold font-montserrat text-[#0a0a0a] mb-2">
                Send an Inquiry
              </h3>
              <p className="text-[#3a3a3a] text-xs mb-8 font-medium">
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
