import React from 'react';
import { motion } from 'motion/react';
import { MapPin, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, WHY_CHOOSE_US } from '../../constants';

export default function About() {
  return (
    <section id="about" className="py-24 bg-brand-dark overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10 aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop"
                alt="GMB Expert Rohit"
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-yellow/10 mix-blend-overlay"></div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-8 -right-8 bg-brand-yellow p-8 rounded-3xl shadow-xl z-20 hidden md:block"
            >
              <div className="text-brand-black">
                <p className="text-5xl font-bold mb-1">5+</p>
                <p className="text-sm font-bold uppercase tracking-widest leading-tight">Years Of<br />Experience</p>
              </div>
            </motion.div>
            
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-brand-yellow/5 rounded-full blur-3xl"></div>
          </div>

          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-brand-yellow font-bold tracking-[0.3em] uppercase text-xs mb-4 block">ABOUT THE EXPERT</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                Specialist in Google Business Profile SEO in Agra
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                I am GMB Expert Rohit, dedicated to helping local businesses in Agra gain the visibility they deserve. With a deep understanding of the local market and Google's ranking algorithms, I've helped numerous businesses transform their local presence.
              </p>
              
              <div className="flex items-center gap-4 mb-10 p-4 bg-white/5 rounded-2xl border border-white/10 w-fit">
                <div className="h-12 w-12 bg-brand-yellow/10 rounded-full flex items-center justify-center text-brand-yellow">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Deep Local Expertise</p>
                  <p className="text-gray-500 text-xs">Agra, Uttar Pradesh Market Specialist</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-12">
                {WHY_CHOOSE_US.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-brand-yellow shrink-0" />
                    <span className="text-gray-300 font-medium text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-brand-yellow font-bold uppercase tracking-widest text-sm group"
              >
                Learn More About My Process
                <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                  <ArrowUpRight size={18} />
                </motion.div>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
