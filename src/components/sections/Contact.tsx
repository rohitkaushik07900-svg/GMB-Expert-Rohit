import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../../constants';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-brand-dark relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-yellow font-bold tracking-[0.3em] uppercase text-xs mb-4 block">CONTACT US</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Let's Rank Your Business To The Top</h2>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed">
              Ready to dominate Agra's local search results? Send us a message or give us a call for a free consultation.
            </p>

            <div className="space-y-8">
              <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-brand-yellow/10 rounded-2xl flex items-center justify-center text-brand-yellow group-hover:bg-brand-yellow group-hover:text-brand-black transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">CALL US</p>
                  <p className="text-white text-xl font-bold">+91 {BUSINESS_INFO.phone}</p>
                </div>
              </a>

              <a href={`mailto:${BUSINESS_INFO.email}`} className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-brand-yellow/10 rounded-2xl flex items-center justify-center text-brand-yellow group-hover:bg-brand-yellow group-hover:text-brand-black transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">EMAIL US</p>
                  <p className="text-white text-xl font-bold">{BUSINESS_INFO.email}</p>
                </div>
              </a>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-brand-yellow/10 rounded-2xl flex items-center justify-center text-brand-yellow shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">VISIT US</p>
                  <p className="text-white text-lg font-bold leading-snug">{BUSINESS_INFO.address}</p>
                </div>
              </div>
            </div>

            {/* Map Embed Placeholder (Real Google Map Embed using Address) */}
            <div className="mt-12 w-full h-[250px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <iframe
                title="Office Location"
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3549.3323497672!2d78.00693527411!3d27.18870163351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3974776269298511%3A0x7d6c567bb0b818!2sSanjay%20Place%2C%20Agra%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1714101452445!5m2!1sen!2sin`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-brand-black rounded-3xl border border-white/5 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-white mb-8">Send A Message</h3>
            <form className="space-y-6">
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-brand-yellow focus:outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Phone Number</label>
                <input
                  type="tel"
                  placeholder="+91 12345 67890"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-brand-yellow focus:outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Service Interested In</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-brand-yellow focus:outline-none transition-all appearance-none cursor-pointer">
                  <option className="bg-brand-black">GMB Optimization</option>
                  <option className="bg-brand-black">Local SEO</option>
                  <option className="bg-brand-black">Website SEO</option>
                  <option className="bg-brand-black">Review Management</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Your Message</label>
                <textarea
                  rows={4}
                  placeholder="How can we help you grow?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-brand-yellow focus:outline-none transition-all resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-brand-yellow text-brand-black py-5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white transition-all uppercase tracking-widest text-sm"
              >
                SEND MESSAGE
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
