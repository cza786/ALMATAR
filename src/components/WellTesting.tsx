'use client';

import { motion } from 'framer-motion';

export default function WellTesting() {
  return (
    <section className="py-20 bg-white text-[#0a0a0a] relative border-b-2 border-[#a8812a]" id="well-testing">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
            <span className="font-oswald text-xs tracking-[0.45em] uppercase text-[#a8812a] font-bold">Surface Testing</span>
            <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
          </div>

          <h2 className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-6 text-[#0a0a0a]">
            Surface Well Testing & Monitoring
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col">
            <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed mb-6 font-medium">
              <strong className="text-[#a8812a]">ALMATAR</strong> provides surface well test solutions based on extensive field experience and a full understanding of the attributes of a well enabling you to achieve operational efficiency.
            </p>
            <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed mb-6">
              ALMATAR well testing specializes in surface production testing and flowback services to optimize maximum initial production performance.
            </p>
            <div className="p-6 border-l-4 border-[#a8812a] bg-[#f8f9fa] border border-[#a8812a]/30 rounded-r-xl">
              <p className="text-[#0a0a0a] text-sm md:text-base leading-relaxed font-bold">
                At ALMATAR, our well testing has a diverse fleet of equipment along with the knowledge to effectively treat each well as its own specialized and unique project.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="border-4 border-[#a8812a] rounded-2xl overflow-hidden shadow-xl bg-[#f0e37b]">
              <img 
                src="/images/well-testing-separator.jpg" 
                alt="ALMATAR Surface Test Separator Package"
                className="w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
