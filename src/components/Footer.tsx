import React from 'react';
import { RESUME_DATA } from '../constants';

export const Footer = () => {
  const latestExp = RESUME_DATA.experience[0];

  return (
    <footer className="w-full px-12 py-6 border-t border-slate-900 bg-slate-950/80 backdrop-blur-md flex flex-col md:flex-row justify-between items-center gap-6 z-20 relative">
      <div className="flex items-center gap-6 flex-wrap justify-center md:justify-start">
        <div className="flex flex-col">
          <span className="mono-label">Latest Role</span>
          <span className="text-sm font-medium">{latestExp.role} at {latestExp.company}</span>
        </div>
        <div className="hidden md:block h-8 w-[1px] bg-slate-800"></div>
        <div className="flex flex-col">
          <span className="mono-label">Key Project</span>
          <span className="text-sm font-medium">{latestExp.project || 'Infrastructure Execution'}</span>
        </div>
      </div>

      <div className="flex gap-4 flex-wrap justify-center">
        <div className="status-chip bg-green-500/10 border-green-500/20 text-green-400">
          LIVE_STATUS: OPEN_FOR_HIRING
        </div>
        <div className="status-chip bg-slate-800 border-slate-700 text-slate-300">
          LOC: 28.4595° N, 77.0266° E
        </div>
        <p className="text-slate-600 text-[10px] uppercase font-bold tracking-[0.2em] self-center md:ml-4">
          © {new Date().getFullYear()} ANIMESH KUMAR
        </p>
      </div>
    </footer>
  );
};
