'use client';

import { motion } from 'framer-motion';

export default function DrillingServices() {
  return (
    <section className="py-20 bg-white text-[#0a0a0a] relative border-b-2 border-[#a8812a]" id="drilling">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
            <span className="font-oswald text-xs tracking-[0.45em] uppercase text-[#a8812a] font-bold">Onshore Rigs & Logistics</span>
            <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
          </div>

          <h2 className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-6 text-[#0a0a0a]">
            Drilling & Workover Services
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="flex flex-col">
            <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed mb-6 font-medium">
              <strong className="text-[#a8812a]">ALMATAR Petroleum Services</strong> provides the latest drilling technologies for directional drilling, casing running, and Cementing services.
            </p>
            <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed mb-6">
              Our comprehensive integration drilling services, processes and personnel delivers best drilling performance with faster rates of penetration, superior hole quality and precise wellbore placement.
            </p>
          </div>

          <div className="relative">
            <div className="border-4 border-[#a8812a] rounded-2xl overflow-hidden shadow-xl bg-[#f0e37b]">
              <img 
                src="/images/drilling-workover.jpg" 
                alt="ALMATAR Onshore Drilling Rig"
                className="w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>

        {/* Drilling Fluid & Construction */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#f8f9fa] border-2 border-[#a8812a] rounded-2xl p-8 shadow-sm">
            <h3 className="font-montserrat font-black text-[#a8812a] text-xl mb-4 uppercase">
              Drilling Fluid & Chemical Services
            </h3>
            <p className="text-[#3a3a3a] text-sm leading-relaxed mb-4">
              ALMATAR provides innovative fluid systems designed to advance the science of drilling wells. By combining existing technologies into a single package and developing new approaches in fluid chemistry, ALMATAR performance levels reach new heights for customers.
            </p>
            <p className="text-[#0a0a0a] text-sm leading-relaxed font-bold">
              Engineers provide on-site advice and laboratory specialists analyze samples for customized drilling fluids.
            </p>
          </div>

          <div className="bg-[#f8f9fa] border-2 border-[#a8812a] rounded-2xl p-8 shadow-sm">
            <h3 className="font-montserrat font-black text-[#a8812a] text-xl mb-4 uppercase">
              Construction Services & Logistics
            </h3>
            <p className="text-[#3a3a3a] text-sm leading-relaxed mb-4">
              ALMATAR in collaboration with highly reputed Partners are leading the way, breaking ground and discovering new paths, while raising industry standards.
            </p>
            <p className="text-[#0a0a0a] text-sm leading-relaxed font-bold">
              ALMATAR provides all required services related to construction (Logistics, Transportations, Manpower's, Catering).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
