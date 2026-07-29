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
    <section className="py-24 bg-dark relative overflow-hidden" id="services">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-4"
          >
            <div className="w-10 h-[2px] bg-gold-grad shrink-0"></div>
            <span className="font-oswald text-sm tracking-[0.45em] uppercase text-gold">What We Do</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-montserrat text-3xl md:text-5xl font-black leading-tight mb-6 bg-gradient-to-br from-white to-gold-light bg-clip-text text-transparent"
          >
            ALMATAR WELL SERVICES IN SYRIA
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {services.map((svc, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative bg-[#161616] border border-white/5 rounded-xl p-8 overflow-hidden hover:-translate-y-3 transition-transform duration-500 shadow-[0_24px_60px_rgba(212,175,55,0.05)] hover:shadow-[0_24px_60px_rgba(212,175,55,0.15)] hover:border-gold/30"
            >
              {/* Hover gradients */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold-grad origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

              <div className="relative overflow-hidden rounded-md mb-6">
                <img 
                  src={svc.image} 
                  alt={svc.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-all duration-700"
                />
              </div>

              <div className="text-gold mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 origin-left">
                {svc.icon}
              </div>

              <h3 className="font-montserrat text-white font-bold text-lg mb-3 tracking-wide">
                {svc.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {svc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
