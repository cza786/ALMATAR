'use client';

import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import AlmatarLogo from '@/components/AlmatarLogo';
import { ArrowRight, ShieldCheck, Award, Sparkles, ChevronRight, Activity, Globe2 } from 'lucide-react';

const featuredServices = [
  {
    title: 'Coiled Tubing Unit',
    desc: 'Continuous heavy-duty tubing fleets for matrix acidizing, nitrogen lift, and wellbore cleanout.',
    href: '/services/coiled-tubing',
    img: '/images/coiled-tubing-unit.jpg',
    tag: 'HIGH PRESSURE',
  },
  {
    title: 'Nitrogen Pumping Skid',
    desc: 'High-pressure liquid nitrogen conversion skids for pipeline displacement and well unloading.',
    href: '/services/nitrogen',
    img: '/images/nitrogen-pumping-skid.jpg',
    tag: 'WELL DISPLACEMENT',
  },
  {
    title: 'Wellhead Maintenance',
    desc: 'API-certified wellhead installation, valve pressure testing, and field maintenance services.',
    href: '/services/wellhead',
    img: '/images/hero-oilfield-sunset.jpg',
    tag: 'API CERTIFIED',
  },
  {
    title: 'Drilling & Workover Rigs',
    desc: 'Onshore drilling rigs, workover fleets, and heavy engineering logistics in Syria.',
    href: '/services/drilling',
    img: '/images/drilling-workover.jpg',
    tag: 'ONSHORE RIGS',
  },
  {
    title: 'Slickline Console Unit',
    desc: 'Mechanical slickline operations for plug setting and bottom-hole pressure measurements.',
    href: '/services/slickline',
    img: '/images/slickline-console.jpg',
    tag: 'MECHANICAL INTERVENTION',
  },
  {
    title: 'Stimulation Pumping Truck',
    desc: 'High-volume matrix acidizing and chemical treatment pumping fleets for reservoir stimulation.',
    href: '/services/stimulation',
    img: '/images/stimulation-pumping-truck.jpg',
    tag: 'RESERVOIR STIMULATION',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Home() {
  return (
    <main className="flex-1 bg-white text-[#0a0a0a] selection:bg-[#a8812a] selection:text-black">
      {/* Hero Section - Document Exact White Style */}
      <section className="relative py-20 bg-white border-b-2 border-[#a8812a]" id="home">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Document Branding & Text */}
            <div className="flex flex-col items-start">
              {/* Document Logo Hero Header */}
              <div className="mb-6">
                <AlmatarLogo size="xl" />
              </div>

              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#f8f9fa] border border-[#a8812a] mb-6">
                <span className="w-2.5 h-2.5 rounded-full bg-[#a8812a]" />
                <span className="font-oswald text-xs tracking-[0.3em] uppercase text-[#a8812a] font-bold">
                  Syria — Damascus & Qamishli Hubs
                </span>
              </div>

              <h1 className="font-montserrat text-3xl md:text-5xl font-black leading-tight tracking-tight text-[#0a0a0a] mb-6">
                <span className="text-[#a8812a]">Integrated</span> Oilfield & Projects Management
              </h1>

              <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed mb-8 font-medium">
                ALMATAR delivers specialized onshore oilfield & gas services supporting Syrian oil operations in Damascus and Qamishli through international technical collaboration, heavy fleets, and zero compromise on safety.
              </p>

              <div className="flex gap-4 flex-wrap">
                <Link 
                  href="/services" 
                  className="inline-flex items-center gap-3 bg-[#a8812a] hover:bg-[#7a5c1a] text-black font-montserrat font-bold text-xs md:text-sm tracking-wider uppercase px-8 py-4 rounded-xl transition-colors duration-200 shadow-md"
                >
                  <span>Explore All Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link 
                  href="/about" 
                  className="inline-flex items-center gap-2 border-2 border-[#a8812a] bg-[#f8f9fa] text-[#a8812a] hover:bg-[#a8812a] hover:text-black font-montserrat font-bold text-xs md:text-sm tracking-wider uppercase px-8 py-4 rounded-xl transition-colors duration-200"
                >
                  <span>Company Profile</span>
                </Link>
              </div>
            </div>

            {/* Right: Document Hero Image in Gold Frame */}
            <div className="relative border-4 border-[#a8812a] rounded-2xl overflow-hidden shadow-2xl bg-[#000000]">
              <Image
                src="/images/hero-oilfield-sunset.jpg"
                alt="ALMATAR Onshore Oilfield Services Operations in Syria"
                width={700}
                height={500}
                priority
                quality={90}
                className="w-full h-[450px] object-cover"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Key Operational Metrics */}
      <section className="py-12 bg-[#f8f9fa] border-b-2 border-[#a8812a]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center p-5 bg-white border-2 border-[#a8812a] rounded-xl shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-[#a8812a]/10 border border-[#a8812a] flex items-center justify-center text-[#a8812a] mb-3">
                <Globe2 className="w-6 h-6" />
              </div>
              <div className="text-3xl md:text-4xl font-black font-montserrat text-[#a8812a] mb-1">2</div>
              <div className="text-[0.7rem] uppercase text-[#0a0a0a] font-oswald tracking-widest font-bold">Regional Hubs (Damascus / Qamishli)</div>
            </div>

            <div className="flex flex-col items-center text-center p-5 bg-white border-2 border-[#a8812a] rounded-xl shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-[#a8812a]/10 border border-[#a8812a] flex items-center justify-center text-[#a8812a] mb-3">
                <Activity className="w-6 h-6" />
              </div>
              <div className="text-3xl md:text-4xl font-black font-montserrat text-[#a8812a] mb-1">8+</div>
              <div className="text-[0.7rem] uppercase text-[#0a0a0a] font-oswald tracking-widest font-bold">Core Technical Domains</div>
            </div>

            <div className="flex flex-col items-center text-center p-5 bg-white border-2 border-[#a8812a] rounded-xl shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-[#a8812a]/10 border border-[#a8812a] flex items-center justify-center text-[#a8812a] mb-3">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="text-3xl md:text-4xl font-black font-montserrat text-[#a8812a] mb-1">100%</div>
              <div className="text-[0.7rem] uppercase text-[#0a0a0a] font-oswald tracking-widest font-bold">QHSE ISO Compliance</div>
            </div>

            <div className="flex flex-col items-center text-center p-5 bg-white border-2 border-[#a8812a] rounded-xl shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-[#a8812a]/10 border border-[#a8812a] flex items-center justify-center text-[#a8812a] mb-3">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="text-3xl md:text-4xl font-black font-montserrat text-[#a8812a] mb-1">24/7</div>
              <div className="text-[0.7rem] uppercase text-[#0a0a0a] font-oswald tracking-widest font-bold">Field Operational Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Grid */}
      <section className="py-24 bg-white border-b-2 border-[#a8812a]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[#a8812a]/40 pb-6">
            <div>
              <div className="text-[#a8812a] text-xs font-oswald tracking-[0.3em] uppercase mb-2 font-bold">
                FIELD OPERATIONS & FLEETS
              </div>
              <h2 className="text-3xl md:text-5xl font-black font-montserrat text-[#0a0a0a]">
                Specialized Oilfield Services
              </h2>
            </div>
            <Link 
              href="/services" 
              className="inline-flex items-center gap-2 text-xs font-montserrat font-bold text-black uppercase tracking-wider bg-[#a8812a] px-5 py-3 rounded-full hover:bg-[#7a5c1a] hover:text-white transition-colors shrink-0 shadow-sm"
            >
              <span>View All Service Pages</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Cards Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredServices.map((item, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Link
                  href={item.href}
                  className="group bg-[#f8f9fa] border-2 border-[#a8812a] rounded-2xl overflow-hidden flex flex-col h-full hover:bg-white transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  <div className="h-56 relative overflow-hidden bg-[#f0e37b] border-b-2 border-[#a8812a]">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-[#a8812a] text-black text-[0.65rem] font-bold font-montserrat px-3 py-1 rounded uppercase tracking-wider shadow-md">
                      {item.tag}
                    </span>
                  </div>

                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-montserrat font-bold text-xl text-[#a8812a] group-hover:text-black transition-colors mb-3">
                        {item.title}
                      </h3>
                      <p className="text-[#3a3a3a] text-sm leading-relaxed mb-6 font-normal">
                        {item.desc}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-montserrat font-bold text-[#a8812a] uppercase tracking-wider pt-3 border-t border-[#a8812a]/30">
                      <span>View Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About & QHSE Feature Highlights */}
      <section className="py-24 bg-[#f8f9fa] border-b-2 border-[#a8812a]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* About Box */}
            <div className="bg-white border-2 border-[#a8812a] rounded-2xl p-8 md:p-10 flex flex-col justify-between shadow-sm">
              <div>
                <div className="w-14 h-14 rounded-xl bg-[#a8812a]/10 border border-[#a8812a] flex items-center justify-center text-[#a8812a] mb-6">
                  <Award className="w-7 h-7" />
                </div>
                <span className="text-[#a8812a] text-xs font-oswald tracking-[0.3em] uppercase font-bold">COMPANY OVERVIEW</span>
                <h3 className="text-2xl md:text-3xl font-bold font-montserrat text-[#0a0a0a] mt-1 mb-4">
                  About ALMATAR Operations
                </h3>
                <p className="text-[#3a3a3a] text-sm md:text-base leading-relaxed mb-8 font-normal">
                  ALMATAR is a premier provider of onshore oilfield services supporting Syrian oil and gas operations in Damascus and Qamishli with international technical standards, specialized equipment fleets, and project logistics.
                </p>
              </div>
              <Link 
                href="/about" 
                className="inline-flex items-center gap-2 text-xs font-montserrat font-bold text-[#a8812a] uppercase tracking-wider hover:underline"
              >
                <span>Read Full Company Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* QHSE Box */}
            <div className="bg-white border-2 border-[#a8812a] rounded-2xl p-8 md:p-10 flex flex-col justify-between shadow-sm">
              <div>
                <div className="w-14 h-14 rounded-xl bg-[#a8812a]/10 border border-[#a8812a] flex items-center justify-center text-[#a8812a] mb-6">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <span className="text-[#a8812a] text-xs font-oswald tracking-[0.3em] uppercase font-bold">QUALITY & SAFETY</span>
                <h3 className="text-2xl md:text-3xl font-bold font-montserrat text-[#0a0a0a] mt-1 mb-4">
                  QHSE Policy & Safety First
                </h3>
                <p className="text-[#3a3a3a] text-sm md:text-base leading-relaxed mb-8 font-normal">
                  Zero accidents, environmental protection, and strict quality control are embedded into every well site intervention, rig service, and liquid nitrogen pumping operation across Syrian oilfield sites.
                </p>
              </div>
              <Link 
                href="/qhse" 
                className="inline-flex items-center gap-2 text-xs font-montserrat font-bold text-[#a8812a] uppercase tracking-wider hover:underline"
              >
                <span>View Safety Certifications</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-20 bg-white text-center">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-5xl font-black font-montserrat text-[#0a0a0a] mb-4">
            Need Equipment or Field Operations Support?
          </h2>
          <p className="text-[#3a3a3a] max-w-xl mx-auto text-sm md:text-base mb-8 font-normal">
            Contact our engineering management team in Damascus & Qamishli for project quotes and service availability.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#a8812a] hover:bg-[#7a5c1a] text-black font-montserrat font-bold text-sm tracking-wider uppercase px-10 py-4.5 rounded-xl transition-colors duration-200 shadow-md"
          >
            Contact ALMATAR Team
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
