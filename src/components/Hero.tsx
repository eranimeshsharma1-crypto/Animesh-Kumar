import React from 'react';
import { motion } from 'motion/react';
import {ArrowRight, FileDown, MapPin} from 'lucide-react';
import { RESUME_DATA } from '../constants';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative z-10 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-3 py-1 mb-6 border border-blue-500/30 bg-blue-500/5 rounded-full text-[10px] uppercase tracking-widest text-blue-400 font-bold"
          >
            7+ Years Experience — Gurgaon, India
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white mb-6 leading-[0.85]"
          >
            Animesh <br/>
            <span className="text-gradient">Kumar</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-lg mb-10 leading-relaxed font-medium"
          >
            Results-driven Project Engineer specialized in large-scale infrastructure, industrial hangars, and G+17 high-rise delivery. Expertise in Mivan systems, PEB steel, and RCC execution.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href="#experience"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-2"
            >
              View Experience
              <ArrowRight className="w-4 h-4" />
            </a>
            <button 
              onClick={() => window.print()}
              className="px-8 py-4 border border-slate-700 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg transition-all backdrop-blur-sm flex items-center justify-center gap-2"
            >
              <FileDown className="w-4 h-4" />
              Download Resume
            </button>
          </motion.div>
        </div>

        <div className="relative z-10 lg:col-span-5 grid grid-cols-1 gap-4">
          {RESUME_DATA.achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="high-density-panel p-6 group hover:border-blue-500/40 transition-colors"
            >
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl font-mono text-blue-400 font-bold tracking-tight">
                  {item.metric}
                </span>
                {item.unit && <span className="text-sm font-mono text-blue-400/60 font-bold uppercase">{item.unit}</span>}
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">
                {item.context}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-blue-500 to-transparent" />
      </motion.div>
    </section>
  );
};
