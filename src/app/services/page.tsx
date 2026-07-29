import ServicesOverview from '@/components/ServicesOverview';
import Footer from '@/components/Footer';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Integrated Oilfield Services — ALMATAR Syria',
  description: 'Explore ALMATAR onshore oilfield & gas services in Syria: Coiled Tubing, Nitrogen Pumping, Stimulation, Wellhead, Slickline, Drilling, Well Testing & Well Intervention.',
};

const serviceCards = [
  {
    title: 'Coiled Tubing Unit',
    desc: 'Heavy-duty continuous tubing units equipped for cleanout, acidizing, nitrogen lift, and workover operations.',
    href: '/services/coiled-tubing',
    image: '/images/coiled-tubing-unit.jpg',
  },
  {
    title: 'Nitrogen Pumping Skid',
    desc: 'High-pressure liquid nitrogen conversion and pumping skids for well displacement and stimulation.',
    href: '/services/nitrogen',
    image: '/images/nitrogen-pumping-skid.jpg',
  },
  {
    title: 'Wellhead & Valve Maintenance',
    desc: 'API-certified wellhead installation, valve pressure testing, greasing, and field maintenance.',
    href: '/services/wellhead',
    image: '/images/hero-oilfield-sunset.jpg',
  },
  {
    title: 'Slickline Console & Unit',
    desc: 'Mechanical slickline operations for plug setting, depth measurements, and wellbore interventions.',
    href: '/services/slickline',
    image: '/images/slickline-console.jpg',
  },
  {
    title: 'Drilling & Workover Rigs',
    desc: 'Onshore drilling rigs, workover rigs, and engineering logistics across Syrian oilfields.',
    href: '/services/drilling',
    image: '/images/drilling-workover.jpg',
  },
  {
    title: 'Stimulation Pumping Truck',
    desc: 'High-volume matrix acidizing and chemical treatment pumping fleets for reservoir stimulation.',
    href: '/services/stimulation',
    image: '/images/stimulation-pumping-truck.jpg',
  },
  {
    title: 'Well Testing & Separators',
    desc: 'Multiphase surface test separators, flare stacks, and real-time production flow rate testing.',
    href: '/services/well-testing',
    image: '/images/well-testing-separator.jpg',
  },
  {
    title: 'Well Intervention Services',
    desc: 'Comprehensive production enhancement, fishing, and well integrity restoration operations.',
    href: '/services/well-intervention',
    image: '/images/frac-storage-tanks.jpg',
  },
];

export default function ServicesDirectoryPage() {
  return (
    <main className="min-h-screen bg-dark">
      <div className="bg-dark/60 py-12 border-b border-gold/20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-4xl md:text-5xl font-black font-montserrat text-gold-grad mb-3">
            OUR SPECIALIZED SERVICES
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            State-of-the-art oilfield equipment, certified field engineers, and technical collaboration in Syria
          </p>
        </div>
      </div>

      <ServicesOverview />

      {/* Grid of Dedicated Service Pages */}
      <section className="py-20 bg-black/60 border-t border-gold/10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-oswald text-xs tracking-[0.3em] uppercase text-gold">EXPLORE SERVICE DOMAINS</span>
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-white mt-2">
              Select a Service for Technical Specifications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceCards.map((service, index) => (
              <Link
                key={index}
                href={service.href}
                className="group bg-dark/90 border border-gold/20 rounded-2xl overflow-hidden flex flex-col hover:border-gold transition-all hover:-translate-y-2 shadow-lg"
              >
                <div
                  className="h-44 bg-cover bg-center relative"
                  style={{ backgroundImage: `url('${service.image}')` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-montserrat font-bold text-lg text-white group-hover:text-gold transition-colors mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-xs leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-montserrat font-bold text-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                    <span>View Specifications</span>
                    <span>→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
