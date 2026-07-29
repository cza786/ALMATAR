'use client';

import { motion } from 'framer-motion';

export default function DrillingServices() {
  return (
    <section className="py-24 bg-dark relative overflow-hidden" id="drilling">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Drilling & Workover */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="flex flex-col">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-4"
            >
              <div className="w-10 h-[2px] bg-gold-grad shrink-0"></div>
              <span className="font-oswald text-sm tracking-[0.45em] uppercase text-gold">Field Development</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-8 text-white"
            >
              DRILLING AND WORKOVER SERVICES IN SYRIA
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-6"
            >
              <strong className="text-gold">ALMATAR Petroleum Services</strong> provides the latest drilling technologies for directional drilling, casing running, and Cementing services.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed mb-6"
            >
              Our comprehensive integration drilling services, processes and personnel delivers best drilling performance with faster rates of penetration, superior hole quality and precise wellbore placement. We offer a variety of directional drilling services for all applications from land operation.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-gold/20 rounded-xl -z-10 bg-[#161616]/50"></div>
            <div className="relative rounded-lg overflow-hidden group">
              <img 
                src="/images/drilling-workover.jpg" 
                alt="ALMATAR Land Drilling Rig, Mud Tanks and Shale Shakers"
                className="w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>
        </div>

        {/* Drilling Fluid & Chemical Services */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 relative"
          >
            <div className="absolute -inset-4 border border-gold/20 rounded-xl -z-10 bg-[#161616]/50"></div>
            <div className="relative rounded-lg overflow-hidden group">
              <img 
                src="/images/drilling-fluids-lab.jpg" 
                alt="ALMATAR Drilling Fluids Laboratory Analysis Specialist"
                className="w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>

          <div className="order-1 lg:order-2 flex flex-col">
            <motion.h3 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="font-montserrat text-2xl md:text-4xl font-black leading-tight mb-6 text-white"
            >
              Drilling Fluid & Chemical Services
            </motion.h3>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-400 text-base leading-relaxed mb-4"
            >
              <strong className="text-gold">ALMATAR</strong> Provide innovative fluid systems and products designed to advance the science of drilling wells. By combining existing technologies into a single package and developing new approaches in fluid chemistry, <strong className="text-gold">ALMATAR</strong> performance levels reaches for new customers.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base leading-relaxed mb-4"
            >
              <strong className="text-gold">ALMATAR's</strong> fluids systems are specially formulated, tested and proven in the harshest drilling applications around the world. These dynamic solutions are changing the way the industry thinks about drilling fluids and the environment.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-6 border-l-4 border-gold/40 bg-white/[0.02] rounded-r-lg"
            >
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                Engineers provide on-site advice and training for the best use of our drilling fluids and equipment. Our engineers are also supported by laboratory specialists who have the ability to analyses samples and customize drilling fluids for clients.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Construction Services */}
        <div className="bg-black border border-gold/20 rounded-2xl p-10 md:p-14 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full filter blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.h3 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="font-montserrat text-2xl md:text-4xl font-black leading-tight mb-6 text-white"
              >
                Construction & Logistics Services
              </motion.h3>

              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-gray-400 text-base leading-relaxed mb-6"
              >
                <strong className="text-gold">ALMATAR</strong> in collaboration with highly reputed Partners are leading the way, breaking ground and discovering new paths, while raising industry standards. As the safety, performance and reliability of equipment, personnel and data continue to play a vital role in the success of the oil and gas industry.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-2 gap-4 mt-8"
              >
                {["Logistics", "Transportations", "Manpower", "Catering"].map((item, idx) => (
                  <div key={idx} className="bg-gold/10 border border-gold/30 rounded-lg p-4 text-center">
                    <span className="font-montserrat font-bold text-gold text-sm tracking-wider uppercase">{item}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="rounded-lg overflow-hidden border border-gold/30 shadow-2xl"
            >
              <img 
                src="/images/construction-logistics.jpg" 
                alt="ALMATAR Base Camp, Heavy Transportation & Crane Operations"
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
