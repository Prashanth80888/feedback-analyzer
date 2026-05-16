import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Cpu, Terminal } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full relative mt-24 md:mt-40 border-t border-white/[0.04] bg-slate-950/60 backdrop-blur-xl px-5 sm:px-8 py-10 md:py-12 overflow-hidden">
      
      {/* Subtle Bottom Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[100px] bg-blue-500/5 rounded-full blur-[50px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 items-center justify-between text-center md:text-left font-mono text-[10px] md:text-[11px] text-slate-500 tracking-wider uppercase">
        
        {/* Core Copyright Identity */}
        <div className="flex items-center justify-center md:justify-start gap-2.5 order-2 md:order-1">
          <ShieldAlert size={14} className="text-slate-600 hidden sm:inline-block" />
          <span className="font-medium text-slate-500">
            © {currentYear} <span className="text-slate-400 font-semibold font-sans tracking-tight">TRINETHRA</span> OPERATIONAL MATRIX. ALL RIGHTS RESERVED.
          </span>
        </div>

        {/* Mini Technical System Hyperlinks */}
        <div className="flex gap-5 justify-center items-center order-3 md:order-2 text-slate-400 font-semibold normal-case font-sans">
          <a href="#features" className="hover:text-blue-400 transition-colors relative group py-1">
            System Specs
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-blue-500/50 transition-all group-hover:w-full" />
          </a>
          <span className="text-slate-800 font-mono text-[9px]">•</span>
          <a href="#" className="hover:text-blue-400 transition-colors relative group py-1">
            Security Protocol
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-blue-500/50 transition-all group-hover:w-full" />
          </a>
        </div>

        {/* High-Tech Runtime Isolation Status Panel */}
        <div className="flex justify-center md:justify-end order-1 md:order-3">
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 bg-slate-900/60 border border-white/[0.04] rounded-xl backdrop-blur-md shadow-inner">
            <div className="flex items-center gap-1.5 text-slate-400 font-semibold text-[9px] md:text-[10px]">
              <Terminal size={12} className="text-blue-500/70" />
              <span>LOCAL REASONING</span>
            </div>
            
            <div className="h-3 w-[1px] bg-white/[0.08]" />

            <div className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span className="text-slate-300 font-bold tracking-widest text-[9px] md:text-[10px] flex items-center gap-1">
                <Cpu size={11} className="text-slate-500" /> LLAMA 3.2 RUNTIME
              </span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}