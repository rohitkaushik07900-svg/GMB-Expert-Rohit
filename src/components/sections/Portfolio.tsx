import React from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, Users, MousePointer2 } from 'lucide-react';

const data = [
  { name: 'Month 1', calls: 120, leads: 40 },
  { name: 'Month 2', calls: 210, leads: 85 },
  { name: 'Month 3', calls: 350, leads: 140 },
  { name: 'Month 4', calls: 480, leads: 210 },
  { name: 'Month 5', calls: 620, leads: 320 },
  { name: 'Month 6', calls: 850, leads: 450 },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-brand-dark relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-yellow font-bold tracking-[0.3em] uppercase text-xs mb-4 block">PORTFOLIO & RESULTS</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Data-Driven Results That Transform Businesses</h2>
            <p className="text-gray-400 text-lg mb-12 leading-relaxed">
              We don't just optimize; we deliver measurable growth. See how our GMB optimization and local SEO strategies have scaled Agra's top businesses.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <div className="text-brand-yellow mb-2"><TrendingUp size={24} /></div>
                <div className="text-3xl font-bold text-white mb-1">350%+</div>
                <div className="text-gray-500 text-xs font-bold uppercase tracking-widest">GMB Impression Growth</div>
              </div>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <div className="text-brand-yellow mb-2"><Users size={24} /></div>
                <div className="text-3xl font-bold text-white mb-1">2.4k+</div>
                <div className="text-gray-500 text-xs font-bold uppercase tracking-widest">Monthly GMB Calls</div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 border border-brand-yellow/20 bg-brand-yellow/5 rounded-2xl">
              <div className="w-12 h-12 bg-brand-yellow rounded-full flex items-center justify-center text-brand-black">
                <MousePointer2 size={24} />
              </div>
              <div>
                <p className="text-white font-bold">Wanna Be Next?</p>
                <p className="text-gray-400 text-sm">Join Agra's fastest growing list of businesses.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-brand-black p-8 rounded-3xl border border-white/5 shadow-2xl relative"
          >
            <div className="absolute top-8 right-8 flex gap-2">
              <div className="w-3 h-3 bg-red-400 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            </div>
            
            <h4 className="text-white font-bold mb-8 flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-yellow rounded-full"></span>
              Client Growth Analytics
            </h4>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FACC15" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#FACC15" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#666" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis stroke="#666" fontSize={10} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #ffffff10', borderRadius: '12px' }}
                    itemStyle={{ color: '#FACC15' }}
                  />
                  <Area type="monotone" dataKey="calls" stroke="#FACC15" fillOpacity={1} fill="url(#colorCalls)" strokeWidth={3} />
                  <Area type="monotone" dataKey="leads" stroke="#ffffff" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-8 flex justify-center gap-8 text-[10px] font-bold tracking-widest text-gray-500 uppercase">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-brand-yellow rounded-full"></div>
                Phone Calls
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-1 border-t-2 border-dashed border-white"></div>
                Website Leads
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
