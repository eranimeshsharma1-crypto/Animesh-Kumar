import React from 'react';
import { motion } from 'motion/react';
import { RESUME_DATA } from '../constants';

export const Metrics = () => {
  return (
    <section className="py-20 border-y border-white/5 relative bg-[#020617]/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {RESUME_DATA.achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group text-center md:text-left"
            >
              <div className="flex items-baseline justify-center md:justify-start gap-1 mb-2">
                <span className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-white to-slate-500 bg-clip-text text-transparent group-hover:to-blue-400 transition-all duration-500">
                  {item.metric}
                </span>
                {item.unit && (
                  <span className="text-xl font-bold text-blue-500/80">{item.unit}</span>
                )}
              </div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-widest leading-tight">
                {item.context}
              </p>
              
              {/* Subtle line */}
              <div className="hidden md:block w-8 h-[2px] bg-blue-500/20 mt-4 group-hover:w-16 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
