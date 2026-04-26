import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../constants';

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-black overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-yellow font-bold tracking-[0.3em] uppercase text-xs mb-4 block">TESTIMONIALS</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Trusted By Agra's Finest Businesses</h2>
            <p className="text-gray-400 leading-relaxed">
              Our success is measured by the growth of our clients. Here's what they have to say about our expert GMB services.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-brand-dark rounded-3xl border border-white/5 relative"
            >
              <div className="absolute top-8 right-8 text-brand-yellow/20">
                <Quote size={40} />
              </div>
              
              <div className="flex gap-1 mb-6 text-brand-yellow">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-300 text-lg mb-8 italic leading-relaxed">
                "{t.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-brand-yellow font-bold text-xl">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-[10px]">{t.name}</h4>
                  <p className="text-gray-500 text-[10px] uppercase tracking-wide">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
