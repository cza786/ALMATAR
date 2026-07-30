'use client';

import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { ArrowRight, ShieldCheck, Award, Sparkles, ChevronRight, Activity, Globe2, Gauge, Anchor, Compass } from 'lucide-react';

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
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Home() {
  return (
    <main className="flex-1 bg-dark text-white selection:bg-gold selection:text-black overflow-hidden">
      {/* Ambient Floating Gold Orbs */}
      <div className="fixed top-1/4 left-10 w-96 h-96 bg-gold/10 rounded-full blur-[120px] pointer-events-none animate-[floatOrb_14s_ease-in-out_infinite] z-0" />
      <div className="fixed bottom-1/4 right-10 w-[30rem] h-[30rem] bg-gold/5 rounded-full blur-[140px] pointer-events-none animate-[floatOrb_18s_ease-in-out_infinite] z-0" />

      {/* Hero Section */}
      <section className="relative h-[92vh] min-h-[720px] flex items-center overflow-hidden z-10" id="home">
        {/* Next.js Priority Hero Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-oilfield-sunset.jpg"
            alt="ALMATAR Onshore Oilfield Services Operations in Syria"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-center animate-[kenBurns_25s_ease-in-out_infinite] brightness-[0.35]"
          />
        </div>
        
        {/* Multi-Layer Gradients & Scanlines */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/90 to-dark/40 z-1" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.2)_0%,transparent_70%)] z-1" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10 z-1 after:content-[''] after:absolute after:left-0 after:right-0 after:h-[2px] after:bg-gold after:animate-[scanLine_8s_ease-in-out_infinite]" />

        {/* High-Tech Technical Radar Accent */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 w-96 h-96 border border-gold/10 rounded-full hidden lg:flex items-center justify-center pointer-events-none">
          <div className="w-72 h-72 border border-gold/15 rounded-full animate-[rotateRing_30s_linear_infinite]" />
          <div className="w-48 h-48 border border-gold/20 rounded-full border-dashed animate-[rotateRing_15s_linear_infinite_reverse]" />
          <Compass className="w-12 h-12 text-gold/20" />
        </div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10 py-12">
          <div className="max-w-3xl">
            {/* Animated Location Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-black/70 border border-gold/40 backdrop-blur-md mb-6 shadow-[0_0_25px_rgba(212,175,55,0.25)]"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-gold animate-ping" />
              <span className="font-oswald text-xs tracking-[0.3em] uppercase text-gold font-medium">
                Syria — Damascus & Qamishli Hubs
              </span>
            </motion.div>

            {/* Main Header with Shimmer */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="font-montserrat text-4xl md:text-6xl lg:text-[5.4rem] font-black leading-[1.03] tracking-tight mb-6"
            >
              <span className="text-gold-grad">Integrated</span><br />
              Oilfield &<br />
              <span className="text-white drop-shadow-[0_4px_25px_rgba(0,0,0,0.9)]">Projects Management</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="text-gray-300 text-base md:text-lg max-w-2xl leading-relaxed mb-10 font-normal drop-shadow-md"
            >
              ALMATAR delivers specialized onshore oilfield & gas services supporting Syrian oil operations in Damascus and Qamishli through international technical collaboration, heavy fleets, and zero compromise on safety.
            </motion.p>

            {/* Action CTA Buttons with Motion */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="flex gap-4 flex-wrap"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link 
                  href="/services" 
                  className="group relative inline-flex items-center gap-3 bg-gold-grad text-black font-montserrat font-bold text-xs md:text-sm tracking-wider uppercase px-8 py-4 rounded-xl hover:brightness-110 transition-all duration-300 shadow-[0_10px_35px_rgba(212,175,55,0.45)] hover:shadow-[0_15px_50px_rgba(212,175,55,0.65)]"
                >
                  <span>Explore All Services</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link 
                  href="/about" 
                  className="inline-flex items-center gap-2 border border-gold/50 bg-black/50 backdrop-blur-md text-gold font-montserrat font-bold text-xs md:text-sm tracking-wider uppercase px-8 py-4 rounded-xl hover:bg-gold hover:text-black transition-all duration-300 shadow-md"
                >
                  <span>Company Profile</span>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Operational Metrics */}
      <section className="py-14 bg-black border-y border-gold/30 relative z-20 shadow-[0_0_50px_rgba(0,0,0,0.9)]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div 
              whileHover={{ y: -4 }}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-3 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold/20 transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                <Globe2 className="w-7 h-7" />
              </div>
              <div className="text-3xl md:text-4xl font-black font-montserrat text-gold-grad mb-1">2</div>
              <div className="text-[0.7rem] uppercase text-gray-400 font-oswald tracking-widest">Regional Hubs (Damascus / Qamishli)</div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -4 }}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-3 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold/20 transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                <Activity className="w-7 h-7" />
              </div>
              <div className="text-3xl md:text-4xl font-black font-montserrat text-gold-grad mb-1">8+</div>
              <div className="text-[0.7rem] uppercase text-gray-400 font-oswald tracking-widest">Core Technical Domains</div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -4 }}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-3 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold/20 transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div className="text-3xl md:text-4xl font-black font-montserrat text-gold-grad mb-1">100%</div>
              <div className="text-[0.7rem] uppercase text-gray-400 font-oswald tracking-widest">QHSE ISO Compliance</div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -4 }}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-3 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold/20 transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="text-3xl md:text-4xl font-black font-montserrat text-gold-grad mb-1">24/7</div>
              <div className="text-[0.7rem] uppercase text-gray-400 font-oswald tracking-widest">Field Operational Support</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Services Grid */}
      <section className="py-28 bg-dark relative overflow-hidden z-10">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 text-gold text-xs font-oswald tracking-[0.3em] uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>FIELD OPERATIONS & FLEETS</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black font-montserrat text-white">
                Specialized Oilfield Services
              </h2>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link 
                href="/services" 
                className="group inline-flex items-center gap-2 text-xs font-montserrat font-bold text-gold uppercase tracking-wider bg-black/70 border border-gold/40 px-5 py-3 rounded-full hover:border-gold hover:bg-gold/15 transition-all shadow-md shrink-0"
              >
                <span>View All Service Pages</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Staggered Motion Grid with Hover Scale */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredServices.map((item, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <Link
                  href={item.href}
                  className="group glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col h-full relative"
                >
                  <div className="h-56 relative overflow-hidden">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-2 via-dark-2/40 to-transparent" />
                    <span className="absolute top-4 left-4 bg-gold-grad text-black text-[0.65rem] font-bold font-montserrat px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                      {item.tag}
                    </span>
                  </div>

                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-montserrat font-bold text-xl text-white group-hover:text-gold transition-colors duration-300 mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed mb-6 font-normal">
                        {item.desc}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-montserrat font-bold text-gold uppercase tracking-wider group-hover:translate-x-1.5 transition-transform duration-300 pt-3 border-t border-gold/15">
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
      <section className="py-24 bg-black/90 border-t border-gold/25 relative z-10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* About Highlight Box */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl p-8 md:p-10 flex flex-col justify-between hover:border-gold/60 transition-all shadow-xl"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-6 shadow-[0_0_25px_rgba(212,175,55,0.25)]">
                  <Award className="w-7 h-7" />
                </div>
                <span className="text-gold text-xs font-oswald tracking-[0.3em] uppercase">COMPANY OVERVIEW</span>
                <h3 className="text-2xl md:text-3xl font-bold font-montserrat text-white mt-1 mb-4">
                  About ALMATAR Operations
                </h3>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8 font-normal">
                  ALMATAR is a premier provider of onshore oilfield services supporting Syrian oil and gas operations in Damascus and Qamishli with international technical standards, specialized fleets, and robust project logistics.
                </p>
              </div>
              <Link 
                href="/about" 
                className="inline-flex items-center gap-2 text-xs font-montserrat font-bold text-gold uppercase tracking-wider hover:translate-x-1 transition-transform"
              >
                <span>Read Full Company Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* QHSE Highlight Box */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl p-8 md:p-10 flex flex-col justify-between hover:border-gold/60 transition-all shadow-xl"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-6 shadow-[0_0_25px_rgba(212,175,55,0.25)]">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <span className="text-gold text-xs font-oswald tracking-[0.3em] uppercase">QUALITY & SAFETY</span>
                <h3 className="text-2xl md:text-3xl font-bold font-montserrat text-white mt-1 mb-4">
                  QHSE Policy & Safety First
                </h3>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8 font-normal">
                  Zero accidents, environmental protection, and strict quality control are embedded into every well site intervention, rig service, and liquid nitrogen pumping operation across Syrian oilfield sites.
                </p>
              </div>
              <Link 
                href="/qhse" 
                className="inline-flex items-center gap-2 text-xs font-montserrat font-bold text-gold uppercase tracking-wider hover:translate-x-1 transition-transform"
              >
                <span>View Safety Certifications</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-20 bg-gradient-to-r from-dark via-gold/15 to-dark border-t border-gold/30 text-center relative overflow-hidden z-10">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black font-montserrat text-white mb-4"
          >
            Need Equipment or Field Operations Support?
          </motion.h2>
          <p className="text-gray-300 max-w-xl mx-auto text-sm md:text-base mb-8 font-normal">
            Contact our engineering management team in Damascus & Qamishli for project quotes and service availability.
          </p>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="inline-block">
            <Link
              href="/contact"
              className="inline-block bg-gold-grad text-black font-montserrat font-bold text-sm tracking-wider uppercase px-10 py-4.5 rounded-xl hover:brightness-110 transition-all duration-300 shadow-[0_10px_45px_rgba(212,175,55,0.5)]"
            >
              Contact ALMATAR Team
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
