'use client';

import { motion } from 'framer-motion';

export default function WellTesting() {
  return (
    <section className="py-24 bg-black relative overflow-hidden" id="well-testing">
      {/* Decorative divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1440 60" className="w-full block" preserveAspectRatio="none" style={{ height: '60px' }}>
          <path d="M0,0 C720,60 720,0 1440,60 L1440,60 L0,60 Z" fill="#111111" />
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 mt-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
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
              <span className="font-oswald text-sm tracking-[0.45em] uppercase text-gold">Surface Testing</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-8 text-white"
            >
              SURFACE WELL TESTING AND MONITORING
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-6"
            >
              <strong className="text-gold">ALMATAR</strong> provides surface well test solutions based on extensive field experience and a full understanding of the attributes of a well enabling you to achieve operational efficiency.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-6"
            >
              <strong className="text-gold">ALMATAR</strong> well testing specializes in surface production testing and flowback services. Works together with our clients to optimize maximum initial production performance.
            </motion.p>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-8"
            >
              Flow back and testing services are vital to the overall production of the well and <strong className="text-gold">ALMATAR</strong> well testing is dedicated to using the highest quality equipment and the personnel.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="p-6 border-l-4 border-gold/40 bg-white/[0.02] rounded-r-lg"
            >
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                At <strong className="text-gold">ALMATAR</strong>, our well testing has a diverse fleet of equipment along with the knowledge to effectively treat each well as its own specialized and unique project. To support these services, the company has a complete line of testing equipment.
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
                src="/images/well-testing-separator.jpg" 
                alt="ALMATAR Surface Well Testing 3-Phase Separator and Choke Manifold"
                className="w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
