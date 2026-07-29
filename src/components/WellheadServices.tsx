'use client';

import { motion } from 'framer-motion';

export default function WellheadServices() {
  const steps = [
    "Wellhead and Christmas Tree Visual Inspection for corrosion, mechanical damage, damaged coating.",
    "Function Testing Christmas Tree and Wellhead Valves",
    "Full greasing (and sealant injection as required) of all Christmas trees and annuli valves.",
    "Pressure Integrity checks on all voids, including (tubing hanger void, control line void, casing hanger void and secondary seal)",
    "Reenergizing and retesting of wellhead seals as required",
    "Rectification of mechanical and pressure integrity issues, including: thread repairs and replacement of components (e.g. greasing fittings, injection fitting and packing port threads.",
    "Replacement of hand wheels, bearing, bonnet seals, valves, Gauges, needle valves and other wellhead accessories."
  ];

  return (
    <section className="py-24 bg-dark relative overflow-hidden" id="wellhead">
      {/* Decorative divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1440 60" className="w-full block" preserveAspectRatio="none" style={{ height: '60px' }}>
          <path d="M0,0 L1440,60 L0,60 Z" fill="#111111" />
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
              <span className="font-oswald text-sm tracking-[0.45em] uppercase text-gold">Surface Equipment</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-8 text-white"
            >
              WELLHEAD AND CHRISTMAS TREE SERVICES
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base leading-relaxed mb-4"
            >
              Wellhead and Christmas Tree is the main equipment for oil production, water injection and down hole operation and maintaining the integrity of such critical equipment is a big challenge and require high efforts and cost associated.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-400 text-base leading-relaxed mb-8"
            >
              <strong className="text-gold">ALMATAR</strong> focused on Wellhead life enhancement, the core services of this portfolio are designed around the concept of proactive preventative maintenance. We believe that value is obtained by creating a maintenance program that is carried out in a timely manner.
            </motion.p>
            
            <motion.h4
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="font-montserrat font-bold text-white mb-4 uppercase tracking-wider text-sm"
            >
              Preventive Maintenance Scope:
            </motion.h4>
            
            <div className="flex flex-col gap-3">
              {steps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex gap-4 items-center bg-white/[0.02] border border-gold/10 p-4 rounded-lg hover:bg-gold/5 hover:border-gold/30 hover:translate-x-2 transition-all duration-300"
                >
                  <div className="w-8 h-8 shrink-0 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center font-montserrat font-bold text-sm text-gold">
                    0{idx + 1}
                  </div>
                  <div className="text-gray-300 text-sm leading-relaxed">
                    {step}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Images */}
          <div className="flex flex-col gap-8">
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
                  alt="Wellhead Integrity and Choke Manifold Inspection"
                  className="w-full object-cover aspect-[16/9] transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 border border-gold/20 rounded-xl -z-10 bg-[#161616]/50"></div>
              
              <div className="relative rounded-lg overflow-hidden group">
                <img 
                  src="/images/hero-oilfield-sunset.jpg" 
                  alt="Wellhead Xmas Tree Valve Maintenance"
                  className="w-full object-cover aspect-[16/9] transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
