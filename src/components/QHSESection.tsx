'use client';

import { motion } from 'framer-motion';

export default function QHSESection() {
  const objectives = [
    "To provide, as far as reasonably practicable, a safe and healthy working environment, safe premises and facilities for staff and visitors.",
    "To create for employees, as far as is practicable, a working environment where potential work-related stressors are avoided, minimized or mitigated through good management practices, effective human resources policies and staff development.",
    "To ensure that all staff are aware of their health and safety responsibilities and know what is expected of them and what they must do to discharge the responsibilities assigned to them.",
    "To ensure that staff have access to appropriate training and development to enable them to discharge competently the responsibilities assigned to them.",
    "To have an effective system for communicating and consulting on health and safety matters and securing the co-operation of employees in implementing the Health and Safety."
  ];

  return (
    <section className="py-20 bg-[#080808] relative border-b border-[#b58c27]/40" id="qhse">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="w-10 h-[2px] bg-[#b58c27] shrink-0"></div>
            <span className="font-oswald text-xs tracking-[0.45em] uppercase text-[#b58c27] font-bold">QHSE COMMITMENT</span>
            <div className="w-10 h-[2px] bg-[#b58c27] shrink-0"></div>
          </div>

          <h2 className="font-montserrat text-3xl md:text-5xl font-black text-[#b58c27] leading-tight mb-6">
            Quality, Health, Safety, and Environmental (QHSE)
          </h2>

          <p className="text-[#c0c0c0] text-base md:text-lg leading-relaxed font-normal">
            It is our intent to demonstrate an ongoing and determined commitment to improving health and safety at work throughout our organization. We will ensure the health and safety at work of all our people and any other people who may be affected by our work activities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#141414] border border-[#b58c27] rounded-xl p-8 relative"
          >
            <img 
              src="/images/drilling-fluids-lab.jpg" 
              alt="ALMATAR Safety and Quality Inspection"
              className="w-full h-56 object-cover rounded-md mb-8 border border-[#b58c27]/30"
            />
            
            <h3 className="font-montserrat text-[#b58c27] font-bold text-lg mb-3">QHSE Policy Statement</h3>
            <p className="text-[#c0c0c0] text-sm md:text-base leading-relaxed">
              Through the implementation of the Health and Safety policy, the Management are committed to achieving the following objectives and comply with the requirements of health and safety legislation.
            </p>
          </motion.div>

          <div className="flex flex-col gap-4">
            <h3 className="font-montserrat text-xs font-extrabold tracking-[0.2em] text-[#b58c27] mb-2 uppercase">
              FIVE KEY QHSE OBJECTIVES
            </h3>

            {objectives.map((obj, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex gap-4 items-center bg-[#121212] border border-[#b58c27]/40 rounded-lg p-4 hover:border-[#b58c27] transition-colors"
              >
                <div className="font-montserrat text-xl font-black text-[#b58c27] min-w-[32px]">
                  0{index + 1}
                </div>
                <div className="text-[#c0c0c0] text-sm leading-relaxed font-normal">
                  {obj}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
