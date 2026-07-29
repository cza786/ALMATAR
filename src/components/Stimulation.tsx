'use client';

import { motion } from 'framer-motion';

export default function Stimulation() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Decorative divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1440 60" className="w-full block" preserveAspectRatio="none" style={{ height: '60px' }}>
          <path d="M0,30 C720,60 720,0 1440,30 L1440,60 L0,60 Z" fill="#111111" />
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 mt-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          
          {/* Text Content */}
          <div className="flex flex-col">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-4"
            >
              <div className="w-10 h-[2px] bg-gold-grad shrink-0"></div>
              <span className="font-oswald text-sm tracking-[0.45em] uppercase text-gold">Stimulation</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-8 text-white"
            >
              HIGH PRESSURE PUMPING AND STIMULATION
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-6"
            >
              A full range of chemical and hydraulic stimulation techniques are offered, either within the high pressure pumping service line or as a combined operation with coiled tubing or Nitrogen pumping systems.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-6"
            >
              The diverse range of operations, from flow line and matrix acidizing to high pressure fracturing services, are serviced from the extensive fleet of pumping and fluid handling equipment on inventory.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gold/5 border-l-4 border-gold p-6 rounded-r-lg mb-6"
            >
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                With a focused management and engineering support team, <strong className="text-gold">ALMATAR</strong> provide a complete stimulation service. <strong className="text-gold">ALMATAR</strong> state of the art high pressure twin pumping units contribute high role of our operations success and performance caliber.
              </p>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-gold/20 rounded-xl -z-10 bg-[#161616]/50"></div>
            
            <div className="relative rounded-lg overflow-hidden group">
              <img 
                src="/images/stimulation-pumping-truck.jpg" 
                alt="ALMATAR Twin Pumping Unit and Acid Tanks"
                className="w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            
            <div className="absolute -top-6 -left-6 bg-black border border-gold/30 p-4 rounded shadow-lg max-w-[220px]">
              <p className="font-montserrat font-bold text-gold text-xs leading-tight uppercase">Twin Batch Mixer Available for Zone I & II</p>
            </div>
          </motion.div>
        </div>

        {/* Fluid Storage Tank Services */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 relative"
          >
            <div className="absolute -inset-4 border border-gold/20 rounded-xl -z-10 bg-[#161616]/50"></div>
            
            <div className="relative rounded-lg overflow-hidden group">
              <img 
                src="/images/frac-storage-tanks.jpg" 
                alt="ALMATAR 500 BBL FRAC Fluid Storage Tanks Fleet"
                className="w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>

          <div className="order-1 lg:order-2 flex flex-col">
            <motion.h3 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="font-montserrat text-2xl md:text-3xl font-black leading-tight mb-6 text-white"
            >
              Fluid Storage Tank Services
            </motion.h3>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-8"
            >
              Our huge fleet of available tanks is ideally located in multi-location. Our team will safely and efficiently coordinate all logistics for the transportation of equipment and fluid tanks.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="font-montserrat font-bold text-gold mb-4 uppercase tracking-wider text-sm">Our tanks fleet consisted of:</h4>
              <ul className="flex flex-col gap-4">
                <li className="flex items-center gap-4 bg-white/[0.02] border border-gold/10 p-4 rounded-lg hover:border-gold/30 hover:bg-gold/10 transition-all">
                  <div className="w-2 h-2 rounded-full bg-gold"></div>
                  <span className="font-inter text-gray-300 font-medium">500 BBL FRAC Tanks.</span>
                </li>
                <li className="flex items-center gap-4 bg-white/[0.02] border border-gold/10 p-4 rounded-lg hover:border-gold/30 hover:bg-gold/10 transition-all">
                  <div className="w-2 h-2 rounded-full bg-gold"></div>
                  <span className="font-inter text-gray-300 font-medium">Acid transport Tanks.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
