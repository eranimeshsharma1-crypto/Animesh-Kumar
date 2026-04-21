import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, ChevronDown, Building2, Briefcase } from 'lucide-react';
import { RESUME_DATA } from '../constants';
import { Experience as ExperienceType } from '../types';
import { cn } from '../lib/utils';

export const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-4">
            Professional <span className="text-blue-500">Timeline</span>
          </h2>
          <p className="text-slate-400">7+ years of structural engineering excellence across large-scale projects.</p>
        </motion.div>

        <div className="space-y-6">
          {RESUME_DATA.experience.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ExperienceCard = ({ exp, index }: { exp: ExperienceType; index: number; key?: React.Key }) => {
  const [isExpanded, setIsExpanded] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        "group relative high-density-panel overflow-hidden transition-all duration-500",
        isExpanded ? "border-blue-500/30 scale-[1.01]" : "hover:border-slate-700"
      )}
    >
      <div 
        className="p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
             <div className="w-12 h-12 rounded-xl bg-blue-500/5 border border-blue-500/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                <Building2 className="w-5 h-5" />
             </div>
             <div>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  {exp.company}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1 font-medium">
                   <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[9px] uppercase font-bold tracking-wider">
                      <Briefcase className="w-3 h-3" />
                      {exp.role}
                   </div>
                   <div className="flex items-center gap-1.5 font-mono">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.dates}
                   </div>
                   <div className="flex items-center gap-1.5 uppercase tracking-tighter">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                   </div>
                </div>
             </div>
          </div>
          
          <div className="flex items-center gap-4 ml-16 md:ml-0">
             <motion.div
               animate={{ rotate: isExpanded ? 180 : 0 }}
               className="p-2 rounded-full bg-white/5 text-slate-500 group-hover:text-white transition-colors"
             >
                <ChevronDown className="w-5 h-5" />
             </motion.div>
          </div>
        </div>

        {exp.project && (
          <div className="mt-4 ml-16 bg-blue-500/5 border border-blue-500/10 rounded-xl p-3">
             <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">Project Focal Point</p>
             <p className="text-sm font-medium text-slate-300">{exp.project}</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-8 pb-8 pt-0 ml-16">
              <div className="w-full h-[1px] bg-white/5 mb-6" />
              <ul className="space-y-4">
                {exp.bullets.map((bullet, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-start gap-3 group/item"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500/40 mt-1.5 group-hover/item:bg-blue-500 transition-colors" />
                    <p className="text-slate-400 text-sm leading-relaxed group-hover/item:text-slate-300 transition-colors">
                      {bullet}
                    </p>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
