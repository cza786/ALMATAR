'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="py-20 bg-white text-[#0a0a0a] relative border-b-2 border-[#a8812a]" id="about">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="border-4 border-[#a8812a] p-2 rounded-2xl bg-[#f0e37b] shadow-xl">
              <img 
                src="/images/construction-logistics.jpg" 
                alt="ALMATAR Base Camp Logistics and Operations in Syria"
                className="w-full aspect-[4/3] object-cover rounded-xl"
              />
            </div>
          </motion.div>

          {/* Text Side */}
          <div className="flex flex-col">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
              <span className="font-oswald text-xs tracking-[0.45em] uppercase text-[#a8812a] font-bold">Who We Are</span>
            </div>

            <h2 className="font-montserrat text-3xl md:text-5xl font-black text-[#0a0a0a] leading-tight mb-6">
              Pioneering Oilfield Services in Syria
            </h2>

            <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed mb-8 font-medium">
              ALMATAR as a provider of oil and gas supplies and services in Syria supporting onshore oil operations in the region. Our vision is to build on our unparalleled reputation within the SYR OPCO and to expand further.
            </p>

            {/* Vision Box */}
            <div className="p-6 border-l-4 border-[#a8812a] bg-[#f8f9fa] border border-[#a8812a]/30 rounded-r-xl mb-6 shadow-sm">
              <h4 className="font-montserrat text-sm font-black tracking-widest text-[#a8812a] mb-2 uppercase">OUR VISION</h4>
              <p className="text-[#0a0a0a] text-sm md:text-base leading-relaxed italic font-medium">
                "A range of specialized services and solutions to the oil and gas industry within SYR OPCO with technical collaboration with internationally reputed organization in the industry."
              </p>
            </div>

            {/* Mission Box */}
            <div className="p-6 border-l-4 border-[#a8812a] bg-[#f8f9fa] border border-[#a8812a]/30 rounded-r-xl shadow-sm">
              <h4 className="font-montserrat text-sm font-black tracking-widest text-[#a8812a] mb-2 uppercase">OUR MISSION</h4>
              <p className="text-[#0a0a0a] text-sm md:text-base leading-relaxed mb-3 font-medium">
                Is to establish healthy market competition with no compromise on the quality of services we deliver. To achieve our goal we use the state of the art technology equipment and a highly qualified and experienced service team.
              </p>
              <p className="text-[#0a0a0a] text-sm md:text-base leading-relaxed font-bold">
                Our success is measured by the solutions we offer and customer satisfaction.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
