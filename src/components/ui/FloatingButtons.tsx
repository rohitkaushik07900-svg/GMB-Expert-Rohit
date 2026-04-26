import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../../constants';

export default function FloatingButtons() {
  return (
    <>
      {/* Phone Sticky (Mobile Only) */}
      <div className="fixed bottom-0 left-0 right-0 z-[60] md:hidden p-4">
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="w-full bg-brand-yellow text-brand-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(250,204,21,0.5)] active:scale-95 transition-all text-sm uppercase tracking-widest"
        >
          <Phone size={18} />
          CALL NOW - FREE CONSULTATION
        </a>
      </div>

      {/* WhatsApp Button */}
      <div className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-[60]">
        <motion.a
          href={BUSINESS_INFO.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 md:w-16 md:h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all"
        >
          <MessageCircle size={32} />
        </motion.a>
      </div>
    </>
  );
}
