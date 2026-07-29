'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="py-24 bg-dark relative overflow-hidden" id="about">
      {/* Decorative dividers */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 70" className="w-full block" preserveAspectRatio="none" style={{ height: '70px' }}>
          <path d="M0,35 C480,70 960,0 1440,35 L1440,70 L0,70 Z" fill="#080808" />
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 mt-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-5 border border-gold/25 rounded-md -z-10 animate-[borderGlow_3.5s_ease-in-out_infinite]"></div>
            <div className="absolute -bottom-3 -right-3 w-[55%] h-[55%] bg-gradient-to-br from-[#b8860b]/25 to-transparent rounded-md -z-10"></div>
            
            <img 
              src="/images/construction-logistics.jpg" 
              alt="ALMATAR Base Camp Logistics and Operations in Syria"
              className="w-full aspect-[4/3] object-cover rounded-md shadow-2xl transition-transform duration-700 hover:scale-[1.02]"
            />
          </motion.div>

          {/* Text Side */}
          <div className="flex flex-col">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-4"
            >
              <div className="w-10 h-[2px] bg-gold-grad shrink-0"></div>
              <span className="font-oswald text-sm tracking-[0.45em] uppercase text-gold">Who We Are</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-6 bg-gradient-to-br from-white to-gold-light bg-clip-text text-transparent"
            >
              Pioneering Oilfield Services in Syria
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-8"
            >
              ALMATAR as a provider of oil and gas supplies and services in Syria supporting onshore oil operations in the region. Our vision is to build on our unparalleled reputation within the SYR OPCO and to expand further.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-6 border-l-4 border-gold bg-gold/5 rounded-r-lg mb-6"
            >
              <h4 className="font-montserrat text-sm font-extrabold tracking-widest text-gold mb-2 uppercase">Our Vision</h4>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                "A range of specialized services and solutions to the oil and gas industry within SYR OPCO with technical collaboration with internationally reputed organization in the industry."
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 border-l-4 border-gold/40 bg-white/[0.02] rounded-r-lg"
            >
              <h4 className="font-montserrat text-sm font-extrabold tracking-widest text-gold mb-2 uppercase">Our Mission</h4>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-4">
                Is to establish healthy market competition with no compromise on the quality of services we deliver. To achieve our goal we use the state of the art technology equipment and a highly qualified and experienced service team.
              </p>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                Our success is measured by the solutions we offer and customer satisfaction.
              </p>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
