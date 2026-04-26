import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Phone, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../../constants';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-black">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"
          alt="Digital Marketing Workspace"
          className="w-full h-full object-cover opacity-20 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/95 to-transparent"></div>
        
        {/* Animated grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 bg-brand-yellow/10 border border-brand-yellow/20 text-brand-yellow text-[10px] font-bold tracking-[0.2em] uppercase rounded-full mb-6">
              Expert SEO & GMB Specialist
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight mb-8"
          >
            Grow Your Business on Google with <span className="text-brand-yellow">GMB Expert Rohit</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-400 text-lg md:text-xl max-w-xl mb-12 leading-relaxed"
          >
            Get more calls, leads & customers with expert Google Business Profile SEO and Local search optimization in Agra.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="w-full sm:w-auto bg-brand-yellow text-brand-black px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white transition-all group overflow-hidden relative"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Phone size={20} />
                CALL NOW
              </span>
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto border border-white/20 text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white/5 transition-all"
            >
              FREE CONSULTATION
              <ArrowUpRight size={20} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-16 flex items-center gap-8 grayscale opacity-50 overflow-hidden"
          >
            <div className="flex items-center gap-2 shrink-0">
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-6" referrerPolicy="no-referrer" />
              <span className="text-white text-xs font-bold tracking-widest italic opacity-60">CERTIFIED</span>
            </div>
            <div className="h-px bg-white/20 w-full"></div>
          </motion.div>
        </div>
      </div>

      {/* Side Decorative Text */}
      <div className="hidden lg:block absolute right-[-5rem] top-1/2 -rotate-90 origin-center space-y-4">
        <span className="text-[120px] font-bold text-white/5 whitespace-nowrap leading-none tracking-tighter">
          LOCAL SEO AGRA
        </span>
      </div>
    </section>
  );
}
