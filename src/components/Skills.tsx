import React from 'react';
import { motion } from 'motion/react';
import { RESUME_DATA } from '../constants';
import { Layers, Terminal, ShieldCheck } from 'lucide-react';

export const Skills = () => {
  const icons = [Layers, Terminal, ShieldCheck];

  return (
    <section id="skills" className="py-32 bg-white/[0.01] overflow-hidden relative">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-4">
              Core <span className="text-blue-500">Infrastructure</span> Stack
            </h2>
            <p className="text-slate-400">Mastery in civil execution, planning tools, and QA/QC workflows.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {RESUME_DATA.skills.map((skillGroup, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="high-density-panel p-8 group overflow-hidden"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/5 border border-blue-500/10 flex items-center justify-center text-blue-500 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 scale-90">
                  <Icon className="w-6 h-6" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-6 group-hover:text-blue-400 transition-colors">
                  {skillGroup.category}
                </h3>
                
                <div className="flex flex-wrap gap-2.5">
                  {skillGroup.items.map((item) => (
                    <span 
                      key={item}
                      className="px-3 py-1.5 rounded-lg bg-slate-800/40 border border-slate-700/50 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 hover:text-blue-400 hover:border-blue-500/30 transition-all cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
