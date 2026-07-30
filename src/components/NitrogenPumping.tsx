'use client';

import { motion } from 'framer-motion';

export default function NitrogenPumping() {
  return (
    <section className="py-20 bg-white text-[#0a0a0a] relative border-b-2 border-[#a8812a]" id="nitrogen">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
            <span className="font-oswald text-xs tracking-[0.45em] uppercase text-[#a8812a] font-bold">Nitrogen Services</span>
            <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
          </div>

          <h2 className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-6 text-[#0a0a0a]">
            Nitrogen Pumping Services in Syria
          </h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          <div className="bg-[#f8f9fa] border-2 border-[#a8812a] rounded-2xl p-8 text-center shadow-sm">
            <div className="font-montserrat text-5xl md:text-6xl font-black text-[#a8812a] leading-none mb-3">10,000</div>
            <div className="text-[#0a0a0a] font-bold text-lg mb-2">PSI</div>
            <div className="text-[#3a3a3a] text-xs tracking-[0.2em] uppercase font-bold">Maximum Operating Pressure</div>
          </div>
          <div className="bg-[#f8f9fa] border-2 border-[#a8812a] rounded-2xl p-8 text-center shadow-sm">
            <div className="font-montserrat text-5xl md:text-6xl font-black text-[#a8812a] leading-none mb-3">180K</div>
            <div className="text-[#0a0a0a] font-bold text-lg mb-2">SCF/HR</div>
            <div className="text-[#3a3a3a] text-xs tracking-[0.2em] uppercase font-bold">Maximum Flow Rate Capacity</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="flex flex-col">
            <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed mb-6 font-medium">
              Nitrogen pumping is offered both as a service line in its own right and as a support service to other <strong className="text-[#a8812a]">ALMATAR</strong> product lines with applications varying from gas lifting, wellbore cleanouts and process plant purging to nitrified acid and foam.
            </p>
            <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed mb-6 font-medium">
              <strong className="text-[#a8812a]">ALMATAR</strong> along with our successful alliance with Highly reputed Service Companies provide a high quality range of nitrogen converters from ambient vaporizers for low volume and pressure applications, to diesel powered Zone II rated units capable of 10,000 psi and 180,000 SCF/HR.
            </p>
            <div className="p-6 border-l-4 border-[#a8812a] bg-[#f8f9fa] border border-[#a8812a]/30 rounded-r-xl">
              <p className="text-[#0a0a0a] text-sm md:text-base leading-relaxed font-bold">
                Liquid nitrogen transport tanks and high pressure treating iron are supplied from inventory to provide a complete service package.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="border-4 border-[#a8812a] rounded-2xl overflow-hidden shadow-xl bg-[#f0e37b]">
              <img 
                src="/images/nitrogen-pumping-skid.jpg" 
                alt="ALMATAR Zone II Cryogenic Liquid Nitrogen (LN2) Pumping Skid"
                className="w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
