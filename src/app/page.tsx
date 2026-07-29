'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { ArrowRight, ShieldCheck, Award, Wrench, Flame, Gauge } from 'lucide-react';

const featuredServices = [
  {
    title: 'Coiled Tubing Unit',
    desc: 'Heavy continuous tubing equipment for cleanouts, acidizing, and well stimulation.',
    href: '/services/coiled-tubing',
    img: '/images/coiled-tubing-unit.jpg',
    tag: 'HIGH PRESSURE',
  },
  {
    title: 'Nitrogen Pumping Skid',
    desc: 'High-pressure liquid nitrogen conversion skids for well displacement and lifting.',
    href: '/services/nitrogen',
    img: '/images/nitrogen-pumping-skid.jpg',
    tag: 'UNLOADING & PURGING',
  },
  {
    title: 'Wellhead Maintenance',
    desc: 'API-certified wellhead installation, valve pressure testing, and field maintenance.',
    href: '/services/wellhead',
    img: '/images/hero-oilfield-sunset.jpg',
    tag: 'API CERTIFIED',
  },
  {
    title: 'Drilling & Workover Rigs',
    desc: 'Onshore drilling rigs, workover fleets, and engineering logistics in Syria.',
    href: '/services/drilling',
    img: '/images/drilling-workover.jpg',
    tag: 'ONSHORE RIGS',
  },
  {
    title: 'Slickline Console Unit',
    desc: 'Mechanical slickline operations for plug setting and bottom-hole gauge measurements.',
    href: '/services/slickline',
    img: '/images/slickline-console.jpg',
    tag: 'MECHANICAL INTERVENTION',
  },
  {
    title: 'Stimulation Pumping Truck',
    desc: 'High-volume matrix acidizing and chemical treatment pumping trucks.',
    href: '/services/stimulation',
    img: '/images/stimulation-pumping-truck.jpg',
    tag: 'RESERVOIR STIMULATION',
  },
];

export default function Home() {
  return (
    <main className="flex-1 bg-dark">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[650px] flex items-center overflow-hidden" id="home">
        {/* Hero Background */}
        <div className="absolute inset-0 bg-[url('/images/hero-oilfield-sunset.jpg')] bg-cover bg-center animate-[kenBurns_22s_ease-in-out_infinite] brightness-[0.40]" />
        
        {/* Dynamic Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,.88)_0%,rgba(184,134,11,.15)_50%,rgba(0,0,0,.92)_100%)] bg-[length:200%_200%]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,.80)_100%)]" />
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-12 h-[2px] bg-gold-grad" />
              <span className="font-oswald text-xs md:text-sm tracking-[0.4em] uppercase text-gold">
                Syria — Damascus & Qamishli
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="font-montserrat text-4xl md:text-6xl lg:text-[5.2rem] font-black leading-[1.05] mb-6"
            >
              <span className="text-gold-grad">Integrated</span><br />
              Oilfield &<br />
              Projects Management
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="text-white/90 text-base md:text-lg max-w-xl leading-relaxed mb-10 drop-shadow"
            >
              ALMATAR delivers specialized onshore oilfield & gas services in Syria (Damascus / Qamishli) through technical collaboration with internationally reputed organizations — state-of-the-art equipment and zero compromise on quality.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="flex gap-4 flex-wrap"
            >
              <Link 
                href="/services" 
                className="bg-gold-grad text-black font-montserrat font-bold text-xs md:text-sm tracking-wider uppercase px-8 py-4 rounded hover:-translate-y-1 transition-all shadow-[0_12px_35px_rgba(212,175,55,0.4)] flex items-center gap-2"
              >
                <span>Explore All Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                href="/about" 
                className="border border-gold/60 text-gold font-montserrat font-bold text-xs md:text-sm tracking-wider uppercase px-8 py-4 rounded hover:bg-gold hover:text-black transition-all hover:-translate-y-1"
              >
                About ALMATAR
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Operational Metrics */}
      <section className="py-10 bg-black border-y border-gold/20 relative z-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="text-3xl md:text-4xl font-black font-montserrat text-gold mb-1">2</div>
              <div className="text-xs uppercase text-gray-400 font-oswald tracking-widest">Regional Hubs (Damascus / Qamishli)</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl md:text-4xl font-black font-montserrat text-gold mb-1">8+</div>
              <div className="text-xs uppercase text-gray-400 font-oswald tracking-widest">Core Oilfield Domains</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl md:text-4xl font-black font-montserrat text-gold mb-1">100%</div>
              <div className="text-xs uppercase text-gray-400 font-oswald tracking-widest">QHSE ISO Compliance</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl md:text-4xl font-black font-montserrat text-gold mb-1">24/7</div>
              <div className="text-xs uppercase text-gray-400 font-oswald tracking-widest">Onshore Field Operations</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Grid */}
      <section className="py-24 bg-dark">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="font-oswald text-xs tracking-[0.3em] uppercase text-gold">FIELD OPERATIONS</span>
              <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-white mt-2">
                Specialized Oilfield Services
              </h2>
            </div>
            <Link 
              href="/services" 
              className="text-xs font-montserrat font-bold text-gold uppercase tracking-wider flex items-center gap-2 hover:underline shrink-0"
            >
              <span>View All 8 Service Pages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className="group bg-black/60 border border-gold/20 rounded-2xl overflow-hidden flex flex-col hover:border-gold transition-all hover:-translate-y-2 shadow-xl"
              >
                <div 
                  className="h-48 bg-cover bg-center relative"
                  style={{ backgroundImage: `url('${item.img}')` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  <span className="absolute top-4 left-4 bg-gold-grad text-black text-[0.65rem] font-bold font-montserrat px-3 py-1 rounded uppercase tracking-wider">
                    {item.tag}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-montserrat font-bold text-xl text-white group-hover:text-gold transition-colors mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-montserrat font-bold text-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                    <span>Explore Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About & QHSE Highlights */}
      <section className="py-20 bg-black/80 border-t border-gold/10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* About Card */}
            <div className="bg-dark/80 border border-gold/20 rounded-2xl p-8 md:p-10 flex flex-col justify-between hover:border-gold/50 transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-6">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold font-montserrat text-white mb-4">
                  About ALMATAR Operations
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                  ALMATAR is a premier provider of onshore oilfield services supporting Syrian oil and gas operations in Damascus and Qamishli with international technical standards and robust project logistics.
                </p>
              </div>
              <Link 
                href="/about" 
                className="inline-flex items-center gap-2 text-xs font-montserrat font-bold text-gold uppercase tracking-wider hover:underline"
              >
                <span>Read Full Company Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* QHSE Card */}
            <div className="bg-dark/80 border border-gold/20 rounded-2xl p-8 md:p-10 flex flex-col justify-between hover:border-gold/50 transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold font-montserrat text-white mb-4">
                  QHSE Policy & Safety First
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                  Zero accidents, environmental protection, and strict quality control are embedded into every well site intervention, rig service, and liquid nitrogen pumping operation.
                </p>
              </div>
              <Link 
                href="/qhse" 
                className="inline-flex items-center gap-2 text-xs font-montserrat font-bold text-gold uppercase tracking-wider hover:underline"
              >
                <span>View Safety Certifications</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-16 bg-gradient-to-r from-dark via-gold/10 to-dark border-t border-gold/20 text-center">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-white mb-4">
            Need Equipment or Field Operations Support?
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto text-sm md:text-base mb-8">
            Contact our engineering management team in Damascus & Qamishli for project quotes and service availability.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gold-grad text-black font-montserrat font-bold text-sm tracking-wider uppercase px-10 py-4 rounded hover:brightness-110 transition-all shadow-[0_8px_30px_rgba(212,175,55,0.4)]"
          >
            Contact ALMATAR Team
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
