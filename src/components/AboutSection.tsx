'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="py-20 bg-[#080808] relative border-b border-[#b58c27]/40" id="about">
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
            <div className="border-2 border-[#b58c27] p-2 rounded-xl bg-[#141414]">
              <img 
                src="/images/construction-logistics.jpg" 
                alt="ALMATAR Base Camp Logistics and Operations in Syria"
                className="w-full aspect-[4/3] object-cover rounded-lg"
              />
            </div>
          </motion.div>

          {/* Text Side */}
          <div className="flex flex-col">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-10 h-[2px] bg-[#b58c27] shrink-0"></div>
              <span className="font-oswald text-xs tracking-[0.45em] uppercase text-[#b58c27] font-bold">Who We Are</span>
            </div>

            <h2 className="font-montserrat text-3xl md:text-5xl font-black text-white leading-tight mb-6">
              Pioneering Oilfield Services in Syria
            </h2>

            <p className="text-[#c0c0c0] text-base md:text-lg leading-relaxed mb-8">
              ALMATAR as a provider of oil and gas supplies and services in Syria supporting onshore oil operations in the region. Our vision is to build on our unparalleled reputation within the SYR OPCO and to expand further.
            </p>

            {/* Vision Box - Matching PDF yellow/gold accent */}
            <div className="p-6 border-l-4 border-[#b58c27] bg-[#141414] rounded-r-lg mb-6">
              <h4 className="font-montserrat text-sm font-extrabold tracking-widest text-[#b58c27] mb-2 uppercase">OUR VISION</h4>
              <p className="text-[#c0c0c0] text-sm md:text-base leading-relaxed italic">
                "A range of specialized services and solutions to the oil and gas industry within SYR OPCO with technical collaboration with internationally reputed organization in the industry."
              </p>
            </div>

            {/* Mission Box */}
            <div className="p-6 border-l-4 border-[#c0c0c0] bg-[#121212] rounded-r-lg">
              <h4 className="font-montserrat text-sm font-extrabold tracking-widest text-[#b58c27] mb-2 uppercase">OUR MISSION</h4>
              <p className="text-[#c0c0c0] text-sm md:text-base leading-relaxed mb-3">
                Is to establish healthy market competition with no compromise on the quality of services we deliver. To achieve our goal we use the state of the art technology equipment and a highly qualified and experienced service team.
              </p>
              <p className="text-[#c0c0c0] text-sm md:text-base leading-relaxed font-bold">
                Our success is measured by the solutions we offer and customer satisfaction.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
