'use client';

import { motion } from 'framer-motion';
import { Settings, Droplet, Cylinder, Factory } from 'lucide-react';

export default function ServicesOverview() {
  const services = [
    {
      title: "Coiled Tubing & Nitrogen",
      desc: "Increase production from older and Marginal field with engineered fluids and down-hole systems.",
      image: "/images/coiled-tubing-unit.jpg",
      icon: <Cylinder className="w-8 h-8" />
    },
    {
      title: "Stimulation",
      desc: "Creating highly conductive reservoir flow path to maximize production.",
      image: "/images/stimulation-pumping-truck.jpg",
      icon: <Droplet className="w-8 h-8" />
    },
    {
      title: "Cementing & Drilling",
      desc: "Reducing risk with complete zonal isolation and directional drilling.",
      image: "/images/drilling-workover.jpg",
      icon: <Factory className="w-8 h-8" />
    },
    {
      title: "Wellhead & Slickline",
      desc: "WH & Xmas Tree management, slickline unit control, and preventative maintenance.",
      image: "/images/hero-oilfield-sunset.jpg",
      icon: <Settings className="w-8 h-8" />
    }
  ];

  return (
    <section className="py-20 bg-white text-[#0a0a0a] relative border-b-2 border-[#a8812a]" id="services">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-10 h-[2px] bg-[#a8812a] shrink-0"></div>
            <span className="font-oswald text-xs tracking-[0.45em] uppercase text-[#a8812a] font-bold">What We Do</span>
          </div>

          <h2 className="font-montserrat text-3xl md:text-5xl font-black text-[#0a0a0a] leading-tight mb-4">
            ALMATAR WELL SERVICES IN SYRIA
          </h2>
          <p className="text-[#3a3a3a] max-w-xl text-sm md:text-base font-medium">
            Specialized onshore oilfield equipment, certified field engineering teams, and technical collaboration in Syria.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {services.map((svc, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-[#f8f9fa] border-2 border-[#a8812a] rounded-xl p-6 hover:border-[#7a5c1a] transition-all shadow-sm"
            >
              <div className="relative overflow-hidden rounded-md mb-6 bg-[#f0e37b] border-b-2 border-[#a8812a]">
                <img 
                  src={svc.image} 
                  alt={svc.title}
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="text-[#a8812a] mb-4">
                {svc.icon}
              </div>

              <h3 className="font-montserrat text-[#0a0a0a] font-bold text-lg mb-2 tracking-wide">
                {svc.title}
              </h3>

              <p className="text-[#3a3a3a] text-sm leading-relaxed font-normal">
                {svc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
