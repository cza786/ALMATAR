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
    <section className="py-20 bg-white text-[#0a0a0a] relative border-b-2 border-[#a8812a]" id="qhse">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
            <span className="font-oswald text-xs tracking-[0.45em] uppercase text-[#a8812a] font-bold">QHSE COMMITMENT</span>
            <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
          </div>

          <h2 className="font-montserrat text-3xl md:text-5xl font-black text-[#0a0a0a] leading-tight mb-6 uppercase">
            Quality, Health, Safety, and Environmental (QHSE)
          </h2>

          <p className="text-[#3a3a3a] text-base md:text-lg leading-relaxed font-medium">
            It is our intent to demonstrate an ongoing and determined commitment to improving health and safety at work throughout our organization. We will ensure the health and safety at work of all our people and any other people who may be affected by our work activities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#f8f9fa] border-2 border-[#a8812a] rounded-xl p-8 relative shadow-sm"
          >
            <img 
              src="/images/drilling-fluids-lab.jpg" 
              alt="ALMATAR Safety and Quality Inspection"
              className="w-full h-56 object-cover rounded-md mb-8 border border-[#a8812a]/30"
            />
            
            <h3 className="font-montserrat text-[#a8812a] font-bold text-lg mb-3 uppercase">QHSE Policy Statement</h3>
            <p className="text-[#3a3a3a] text-sm md:text-base leading-relaxed font-medium">
              Through the implementation of the Health and Safety policy, the Management are committed to achieving the following objectives and comply with the requirements of health and safety legislation.
            </p>
          </motion.div>

          <div className="flex flex-col gap-4">
            <h3 className="font-montserrat text-xs font-black tracking-[0.2em] text-[#a8812a] mb-2 uppercase">
              FIVE KEY QHSE OBJECTIVES
            </h3>

            {objectives.map((obj, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex gap-4 items-center bg-[#f8f9fa] border border-[#a8812a] rounded-lg p-4 shadow-sm"
              >
                <div className="font-montserrat text-xl font-black text-[#a8812a] min-w-[32px]">
                  0{index + 1}
                </div>
                <div className="text-[#0a0a0a] text-sm leading-relaxed font-medium">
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
