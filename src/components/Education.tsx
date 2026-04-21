import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, CheckCircle2 } from 'lucide-react';
import { RESUME_DATA } from '../constants';

export const EducationAndCerts = () => {
  return (
    <section id="education" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Education */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <GraduationCap className="text-blue-500" />
              Academic Foundation
            </h2>
            <div className="space-y-8">
              {RESUME_DATA.education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l border-slate-800"
                >
                  <div className="absolute top-0 left-[-4px] w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                  <h3 className="text-xl font-bold text-white mb-1 tracking-tight">{edu.degree}</h3>
                  <p className="text-blue-400 font-bold text-sm mb-2 uppercase tracking-wide">{edu.institution}</p>
                  <p className="text-slate-500 text-xs font-mono font-bold">{edu.dates}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
              <Award className="text-blue-500" />
              Professional Certifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {RESUME_DATA.certifications.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex items-start gap-3 group hover:border-blue-500/30 transition-all"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-500/60 mt-1 group-hover:text-blue-500 transition-colors shrink-0" />
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wide text-slate-400 group-hover:text-white transition-colors">{cert}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Extra Info */}
        <div className="mt-20 p-8 high-density-panel border-t-blue-500/20">
           <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
              <div>
                 <h3 className="text-xl font-bold text-white mb-2">Additional Expertise</h3>
                 <div className="flex flex-wrap gap-4">
                    {RESUME_DATA.extra.map((ex, i) => (
                      <div key={i} className="text-sm text-slate-400 flex items-center gap-2">
                         <div className="w-1 h-1 rounded-full bg-blue-500" />
                         {ex}
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};
