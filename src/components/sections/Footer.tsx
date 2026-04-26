import React from 'react';
import { BUSINESS_INFO } from '../../constants';
import { Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-brand-yellow rounded-lg flex items-center justify-center text-brand-black font-bold">R</div>
              <span className="text-white font-bold text-lg tracking-tight uppercase">GMB Expert Rohit</span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Agra's most trusted partner for Local SEO and Google Business Profile optimization. We help small and medium businesses dominate local search.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-gray-400 hover:text-brand-yellow hover:border-brand-yellow transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Services</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-gray-500 hover:text-brand-yellow transition-all text-sm uppercase tracking-wider">GMB Optimization</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-brand-yellow transition-all text-sm uppercase tracking-wider">Local SEO</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-brand-yellow transition-all text-sm uppercase tracking-wider">Website SEO</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-brand-yellow transition-all text-sm uppercase tracking-wider">Review Management</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Company</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-gray-500 hover:text-brand-yellow transition-all text-sm uppercase tracking-wider">About Us</a></li>
              <li><a href="#portfolio" className="text-gray-500 hover:text-brand-yellow transition-all text-sm uppercase tracking-wider">Our Portfolio</a></li>
              <li><a href="#contact" className="text-gray-500 hover:text-brand-yellow transition-all text-sm uppercase tracking-wider">Contact</a></li>
              <li><a href="#" className="text-gray-500 hover:text-brand-yellow transition-all text-sm uppercase tracking-wider">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Office</h4>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              {BUSINESS_INFO.address}
            </p>
            <a href={`tel:${BUSINESS_INFO.phone}`} className="text-brand-yellow font-bold text-lg block mb-2">
              +91 {BUSINESS_INFO.phone}
            </a>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Available 24/7 For Support</p>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-xs font-medium">
            © {new Date().getFullYear()} GMB Expert Rohit. All Rights Reserved. Designed for High Performance.
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-gray-400 hover:text-white transition-all text-[10px] font-bold uppercase tracking-[0.2em]"
          >
            BACK TO TOP
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-yellow group-hover:bg-brand-yellow transition-all group-hover:text-brand-black">
              <ArrowUp size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
