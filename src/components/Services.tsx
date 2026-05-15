import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import * as LucideIcons from 'lucide-react';
import { useState } from 'react';
import { Service } from '../types';
import ServiceModal from './ServiceModal';

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-brand-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h2 className="text-sm font-semibold tracking-[.25em] text-brand-accent uppercase mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-display font-medium text-brand-primary dark:text-white leading-tight">
            Comprehensive <span className="italic text-brand-accent">Engineering Solutions</span> for every sector.
          </h3>
          <div className="mt-6 w-20 h-1 bg-brand-accent rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, idx) => {
            const IconComponent = (LucideIcons as any)[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setSelectedService(service)}
                className="group bg-white dark:bg-white/5 p-8 rounded-2xl border border-gray-100 dark:border-white/10 hover:border-brand-accent/30 hover:shadow-xl hover:shadow-brand-accent/5 transition-all duration-500 cursor-pointer"
              >
                <div className="p-4 rounded-xl bg-gray-100 dark:bg-white/5 text-brand-primary dark:text-white group-hover:bg-brand-accent group-hover:text-white transition-colors duration-500 w-fit mb-6">
                  {IconComponent && <IconComponent size={28} />}
                </div>
                <h4 className="text-xl font-bold text-brand-primary dark:text-white mb-3">{service.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm mb-6">
                  {service.description}
                </p>
                <button className="text-brand-accent font-semibold text-sm flex items-center gap-2 group/btn">
                  Explore Details
                  <LucideIcons.ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ServiceModal 
        service={selectedService} 
        onClose={() => setSelectedService(null)} 
      />
    </section>
  );
}
