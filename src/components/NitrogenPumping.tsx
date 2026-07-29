'use client';

import { motion } from 'framer-motion';

export default function NitrogenPumping() {
  return (
    <section className="py-24 bg-dark relative overflow-hidden" id="nitrogen">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="w-10 h-[2px] bg-gold-grad shrink-0"></div>
            <span className="font-oswald text-sm tracking-[0.45em] uppercase text-gold">Nitrogen Services</span>
            <div className="w-10 h-[2px] bg-gold-grad shrink-0"></div>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-6 bg-gradient-to-br from-white to-gold-light bg-clip-text text-transparent"
          >
            Nitrogen Pumping Services in Syria
          </motion.h2>
        </div>

        {/* Big animated stats */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20"
        >
          <div className="bg-gold/5 border border-gold/30 rounded-2xl p-10 text-center animate-[pulse_3s_ease-in-out_infinite] hover:-translate-y-2 transition-transform duration-300">
            <div className="font-montserrat text-5xl md:text-6xl font-black text-gold-grad leading-none mb-3">10,000</div>
            <div className="text-gold font-bold text-lg mb-2">PSI</div>
            <div className="text-gray-400 text-xs tracking-[0.2em] uppercase">Maximum Operating Pressure</div>
          </div>
          <div className="bg-gold/5 border border-gold/30 rounded-2xl p-10 text-center animate-[pulse_3s_ease-in-out_infinite] hover:-translate-y-2 transition-transform duration-300" style={{ animationDelay: '1.5s' }}>
            <div className="font-montserrat text-5xl md:text-6xl font-black text-gold-grad leading-none mb-3">180K</div>
            <div className="text-gold font-bold text-lg mb-2">SCF/HR</div>
            <div className="text-gray-400 text-xs tracking-[0.2em] uppercase">Maximum Flow Rate Capacity</div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="flex flex-col">
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-6"
            >
              Nitrogen pumping is offered both as a service line in its own right and as a support service to other <strong className="text-gold">ALMATAR</strong> product lines with applications varying from gas lifting, wellbore cleanouts and process plant purging to nitrified acid and foam.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-6"
            >
              <strong className="text-gold">ALMATAR</strong> along with our successful alliance with Highly reputed Service Companies provide a high quality range of nitrogen converters from ambient vaporizers for low volume and pressure applications, to diesel powered Zone II rated units capable of 10,000 psi and 180,000 SCF/HR.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-6 border-l-4 border-gold/40 bg-white/[0.02] rounded-r-lg"
            >
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                Liquid nitrogen transport tanks and high pressure treating iron are supplied from inventory to provide a complete service package.
              </p>
            </motion.div>
          </div>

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
                src="/images/nitrogen-pumping-skid.jpg" 
                alt="ALMATAR Zone II Cryogenic Liquid Nitrogen (LN2) Pumping Skid"
                className="w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
