'use client';

import { motion } from 'framer-motion';

export default function CoiledTubing() {
  return (
    <section className="py-20 bg-white text-[#0a0a0a] relative border-b-2 border-[#a8812a]" id="coiled-tubing">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 relative"
          >
            <div className="border-4 border-[#a8812a] rounded-2xl overflow-hidden shadow-xl bg-[#f0e37b]">
              <img 
                src="/images/coiled-tubing-unit.jpg" 
                alt="ALMATAR Coiled Tubing Unit and Injector Head"
                className="w-full object-cover aspect-[4/3]"
              />
            </div>
            
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="bg-[#a8812a] text-black font-montserrat font-bold px-4 py-2 rounded text-xs uppercase tracking-wider shadow-sm">
                Zone I & II Suitable
              </span>
              <span className="bg-[#f8f9fa] border-2 border-[#a8812a] text-[#a8812a] font-montserrat font-bold px-4 py-2 rounded text-xs uppercase tracking-wider">
                1.5" - 2" Tubing Size
              </span>
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="order-1 lg:order-2 flex flex-col">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
              <span className="font-oswald text-xs tracking-[0.45em] uppercase text-[#a8812a] font-bold">Tubing Services</span>
            </div>

            <h2 className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-6 text-[#0a0a0a]">
              COILED TUBING SERVICES IN SYRIA
            </h2>

            <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed mb-6 font-medium">
              <strong className="text-[#a8812a]">ALMATAR</strong> offer a comprehensive coiled tubing service, based on a wide range of proven abilities. With units suitable for operation in Zone I and Zone II, <strong className="text-[#a8812a]">ALMATAR</strong> coiled tubing product line is well supported by numerous auxiliary facilities and functions.
            </p>

            <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed mb-8">
              Equipment is drawn from the pumping and nitrogen service lines as required, whilst dedicated support of our coiled tubing extend the scope of operation for wide variety of Onshore applications.
            </p>

            <div className="p-6 border-l-4 border-[#a8812a] bg-[#f8f9fa] border border-[#a8812a]/30 rounded-r-xl">
              <h4 className="font-montserrat font-black text-[#a8812a] mb-2 uppercase tracking-wider">CT Package</h4>
              <p className="text-[#0a0a0a] text-sm md:text-base leading-relaxed font-medium">
                With our highly experienced personnel and engineering capabilities, we can customize the service for job-specific requirements. We provide exactly what our customers need to get the job done. This lets us deliver safe, cost-effective solutions for virtually any operational challenge, including high-pressure/hightemperature and H2S applications with different range of Coiled Tubing size starting from 1.5" up to 2".
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
