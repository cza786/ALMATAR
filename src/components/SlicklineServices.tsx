'use client';

import { motion } from 'framer-motion';

export default function SlicklineServices() {
  return (
    <section className="py-24 bg-dark relative overflow-hidden" id="slickline">
      {/* Decorative divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1440 60" className="w-full block" preserveAspectRatio="none" style={{ height: '60px' }}>
          <path d="M0,60 L1440,0 L1440,60 Z" fill="#111111" />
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
                src="/images/slickline-console.jpg" 
                alt="ALMATAR Zone II Certified Slickline Unit Operator Cabin & Control Console"
                className="w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Overlay Badges */}
            <div className="absolute -bottom-6 right-6 flex flex-col gap-2">
              <div className="bg-gold-grad text-black font-montserrat font-bold px-4 py-2 rounded shadow-lg text-sm text-center">
                108" • 125" • 160"
              </div>
              <div className="bg-black border border-gold/30 text-gold font-montserrat font-bold px-4 py-2 rounded shadow-lg text-sm text-center">
                5K - 15K PSI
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
              <span className="font-oswald text-sm tracking-[0.45em] uppercase text-gold">Intervention</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-8 text-white"
            >
              SLICKLINE SERVICES IN SYRIA
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-6"
            >
              <strong className="text-gold">ALMATAR</strong> offers an extensive range of slickline services with innovative equipment, together with highly trained competent experts. We provide every slickline capability from basic completion intervention applications to advanced services.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-8"
            >
              In addition to standard 108" slickline, we also provide 125" and 160" slickline which gives performance capabilities similar to braided cable. 01 Slickline Package.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 border-l-4 border-gold/40 bg-white/[0.02] rounded-r-lg"
            >
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                <strong className="text-gold">ALMATAR</strong> can also accommodate customer requirements in relation to pressure control equipment ranging from <strong className="text-white">3” to 7 5/8”</strong> and from <strong className="text-white">5K psi to 15K psi</strong>.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
