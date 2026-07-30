'use client';

import { motion } from 'framer-motion';

export default function Stimulation() {
  return (
    <section className="py-20 bg-white text-[#0a0a0a] relative border-b-2 border-[#a8812a]" id="stimulation">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
            <span className="font-oswald text-xs tracking-[0.45em] uppercase text-[#a8812a] font-bold">Stimulation</span>
            <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
          </div>

          <h2 className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-6 text-[#0a0a0a]">
            High Pressure Pumping & Stimulation
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="relative">
            <div className="border-4 border-[#a8812a] rounded-2xl overflow-hidden shadow-xl bg-[#f0e37b]">
              <img 
                src="/images/stimulation-pumping-truck.jpg" 
                alt="ALMATAR High Pressure Twin Batch Stimulation Pumping Truck"
                className="w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed mb-6 font-medium">
              A full range of chemical and hydraulic stimulation techniques are offered, either within the high pressure pumping service line or as a combined operation with coiled tubing or Nitrogen pumping systems.
            </p>
            <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed mb-6">
              The diverse range of operations, from flow line and matrix acidizing to high pressure fracturing services, are serviced from the extensive fleet of pumping and fluid handling equipment.
            </p>
            <div className="p-6 border-l-4 border-[#a8812a] bg-[#f8f9fa] border border-[#a8812a]/30 rounded-r-xl">
              <p className="text-[#0a0a0a] text-sm md:text-base leading-relaxed font-bold">
                <strong className="text-[#a8812a]">ALMATAR</strong> state of the art high pressure twin pumping units contribute a major role to our operations success and performance caliber.
              </p>
            </div>
          </div>
        </div>

        {/* Fluid Storage Tanks */}
        <div className="bg-[#f8f9fa] border-2 border-[#a8812a] rounded-2xl p-8 shadow-sm">
          <h3 className="font-montserrat font-black text-[#a8812a] text-xl mb-4 uppercase">
            Fluid Storage Tank Services
          </h3>
          <p className="text-[#3a3a3a] text-sm md:text-base leading-relaxed mb-4">
            Our huge fleet of available tanks is ideally located across multi-locations in Syria. Our team will safely and efficiently coordinate all logistics for the transportation of equipment and fluid tanks.
          </p>
          <div className="flex flex-wrap gap-4 font-bold text-sm text-[#0a0a0a]">
            <span className="bg-white border border-[#a8812a] px-4 py-2 rounded-lg">
              • 500 BBL FRAC Tanks
            </span>
            <span className="bg-white border border-[#a8812a] px-4 py-2 rounded-lg">
              • Acid Transport Tanks
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
