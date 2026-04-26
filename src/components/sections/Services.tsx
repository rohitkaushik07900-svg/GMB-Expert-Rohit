import React from 'react';
import { motion } from 'motion/react';
import { PlusCircle, TrendingUp, MapPin, Globe, Navigation, Star, ArrowRight } from 'lucide-react';
import { SERVICES } from '../../constants';

const ICON_MAP = {
  PlusCircle: PlusCircle,
  TrendingUp: TrendingUp,
  MapPin: MapPin,
  Globe: Globe,
  Navigation: Navigation,
  Star: Star,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-black relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-yellow font-bold tracking-[0.3em] uppercase text-xs mb-4 block">OUR SERVICES</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Expert Digital Solutions for High Growth</h2>
            <p className="text-gray-400 leading-relaxed">
              Tailored local SEO and GMB strategies designed to put your Agra business on the map and keep it there.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon as keyof typeof ICON_MAP] || Star;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group p-8 bg-brand-dark border border-white/5 rounded-3xl hover:border-brand-yellow/30 transition-all flex flex-col h-full"
              >
                <div className="w-14 h-14 bg-brand-yellow/10 rounded-2xl flex items-center justify-center text-brand-yellow mb-8 group-hover:bg-brand-yellow group-hover:text-brand-black transition-colors">
                  <Icon size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow">{service.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {service.benefits.map((benefit, bIdx) => (
                    <li key={bIdx} className="flex items-center gap-2 text-gray-500 text-xs font-medium">
                      <div className="w-1.5 h-1.5 bg-brand-yellow rounded-full"></div>
                      {benefit}
                    </li>
                  ))}
                </ul>

                <button className="flex items-center gap-2 text-brand-yellow font-bold uppercase tracking-widest text-[10px] group-hover:gap-3 transition-all">
                  GET FREE QUOTE
                  <ArrowRight size={14} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
