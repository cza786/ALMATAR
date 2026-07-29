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
    <section className="py-24 bg-black relative overflow-hidden" id="qhse">
      {/* Background Text Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-montserrat text-[20vw] font-black text-white/[0.02] whitespace-nowrap pointer-events-none select-none z-0">
        QHSE
      </div>

      {/* Decorative dividers */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1440 70" className="w-full block" preserveAspectRatio="none" style={{ height: '70px' }}>
          <polygon points="0,0 1440,70 1440,70 0,70" fill="#111111"/>
          <polygon points="0,0 1440,70 0,70" fill="#080808"/>
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 mt-16 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="w-10 h-[2px] bg-gold-grad shrink-0"></div>
            <span className="font-oswald text-sm tracking-[0.45em] uppercase text-gold">Commitment</span>
            <div className="w-10 h-[2px] bg-gold-grad shrink-0"></div>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-6 bg-gradient-to-br from-white to-gold-light bg-clip-text text-transparent"
          >
            Quality, Health, Safety, and Environmental
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-base md:text-lg leading-relaxed"
          >
            It is our intent to demonstrate an ongoing and determined commitment to improving health and safety at work throughout our organization. We will ensure the health and safety at work of all our people and any other people who may be affected by our work activities.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-gold/5 border border-gold/20 rounded-xl p-8 relative overflow-hidden"
          >
            <div className="absolute -top-6 left-6 font-serif text-[10rem] text-gold/10 leading-none select-none">"</div>
            
            <img 
              src="/images/drilling-fluids-lab.jpg" 
              alt="ALMATAR Safety and Quality Inspection"
              className="w-full h-56 object-cover rounded-md mb-8 shadow-lg"
            />
            
            <h3 className="font-montserrat text-gold font-bold text-lg mb-4">QHSE Policy Statement</h3>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              Through the implementation of the Health and Safety policy, the Management are committed to achieving the following objectives and comply with the requirements of health and safety legislation.
            </p>
          </motion.div>

          <div className="flex flex-col gap-4">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="font-montserrat text-sm font-extrabold tracking-[0.15em] text-white/80 mb-2 uppercase"
            >
              QHSE OBJECTIVES
            </motion.h3>

            {objectives.map((obj, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-4 items-center bg-white/[0.02] border border-gold/10 rounded-lg p-4 hover:bg-gold/10 hover:border-gold/30 hover:translate-x-2 transition-all duration-300"
              >
                <div className="font-montserrat text-xl font-black text-gold/30 min-w-[32px]">
                  0{index + 1}
                </div>
                <div className="text-gray-300 text-sm leading-relaxed">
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
