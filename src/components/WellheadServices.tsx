'use client';

import { motion } from 'framer-motion';

export default function WellheadServices() {
  const scopes = [
    "Wellhead and Christmas Tree Visual Inspection for corrosion, mechanical damage, damaged coating.",
    "Function Testing Christmas Tree and Wellhead Valves",
    "Full greasing (and sealant injection as required) of all Christmas trees and annuli valves.",
    "Pressure Integrity checks on all voids, including (tubing hanger void, control line void, casing hanger void and secondary seal)",
    "Reenergizing and retesting of wellhead seals as required",
    "Rectification of mechanical and pressure integrity issues, including: thread repairs and replacement of components (e.g. greasing fittings, injection fitting and packing port threads).",
    "Replacement of hand wheels, bearing, bonnet seals, valves, Gauges, needle valves and other wellhead accessories."
  ];

  return (
    <section className="py-20 bg-white text-[#0a0a0a] relative border-b-2 border-[#a8812a]" id="wellhead">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
            <span className="font-oswald text-xs tracking-[0.45em] uppercase text-[#a8812a] font-bold">Preventative Maintenance</span>
            <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
          </div>

          <h2 className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-6 text-[#0a0a0a]">
            Wellhead & Christmas Tree Services
          </h2>

          <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed font-medium">
            Wellhead and Christmas Tree is the main equipment for oil production, water injection and down hole operation and maintaining the integrity of such critical equipment is a big challenge.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="flex flex-col">
            <div className="p-6 border-l-4 border-[#a8812a] bg-[#f8f9fa] border border-[#a8812a]/30 rounded-r-xl mb-8">
              <p className="text-[#0a0a0a] text-sm md:text-base leading-relaxed font-bold">
                <strong className="text-[#a8812a]">ALMATAR</strong> focused on Wellhead life enhancement, the core services of this portfolio are designed around the concept of proactive preventative maintenance in accordance with international standards practice.
              </p>
            </div>

            <h3 className="font-montserrat text-xs font-black tracking-[0.2em] text-[#a8812a] uppercase mb-4">
              WORK SCOPES INCLUDED:
            </h3>

            <div className="flex flex-col gap-3">
              {scopes.map((scope, index) => (
                <div 
                  key={index}
                  className="flex gap-4 items-start bg-[#f8f9fa] border border-[#a8812a]/40 rounded-lg p-4"
                >
                  <div className="w-6 h-6 rounded-full bg-[#a8812a] text-black font-montserrat font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {index + 1}
                  </div>
                  <div className="text-[#0a0a0a] text-sm leading-relaxed font-medium">
                    {scope}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="border-4 border-[#a8812a] rounded-2xl overflow-hidden shadow-xl bg-[#f0e37b]">
              <img 
                src="/images/hero-oilfield-sunset.jpg" 
                alt="ALMATAR Wellhead and Xmas Tree Pressure Testing"
                className="w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
