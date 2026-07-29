'use client';

import { motion } from 'framer-motion';

export default function CoiledTubing() {
  return (
    <section className="py-24 bg-dark relative overflow-hidden" id="coiled-tubing">
      {/* Decorative divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1440 60" className="w-full block" preserveAspectRatio="none" style={{ height: '60px' }}>
          <path d="M0,0 L1440,60 L0,60 Z" fill="#111111" />
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 mt-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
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
                src="/images/coiled-tubing-unit.jpg" 
                alt="ALMATAR Coiled Tubing Unit and Injector Head"
                className="w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            
            {/* Overlay Badges */}
            <div className="absolute -bottom-6 -right-6 flex flex-col gap-2">
              <div className="bg-gold-grad text-black font-montserrat font-bold px-4 py-2 rounded shadow-lg text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-black/50 animate-pulse"></span>
                Zone I & II Suitable
              </div>
              <div className="bg-black border border-gold/30 text-gold font-montserrat font-bold px-4 py-2 rounded shadow-lg text-sm ml-4">
                1.5" - 2" Tubing Size
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="order-1 lg:order-2 flex flex-col">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-4"
            >
              <div className="w-10 h-[2px] bg-gold-grad shrink-0"></div>
              <span className="font-oswald text-sm tracking-[0.45em] uppercase text-gold">Tubing Services</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-8 text-white"
            >
              COILED TUBING SERVICES IN SYRIA
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-6"
            >
              <strong className="text-gold">ALMATAR</strong> offer a comprehensive coiled tubing service, based on a wide range of proven abilities. With units suitable for operation in Zone I and Zone II, <strong className="text-gold">ALMATAR</strong> coiled tubing product line is well supported by numerous auxiliary facilities and functions.
            </motion.p>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-8"
            >
              Equipment is drawn from the pumping and nitrogen service lines as required, whilst dedicated support of our coiled tubing extend the scope of operation for wide variety of Onshore applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 border-l-4 border-gold/40 bg-white/[0.02] rounded-r-lg"
            >
              <h4 className="font-montserrat font-bold text-gold mb-3 uppercase tracking-wider">CT Package</h4>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                With our highly experienced personnel and engineering capabilities, we can customize the service for job-specific requirements. We provide exactly what our customers need to get the job done. This lets us deliver safe, cost-effective solutions for virtually any operational challenge, including high-pressure/hightemperature and H2S applications with different range of Coiled Tubing size starting from 1.5" up to 2".
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
