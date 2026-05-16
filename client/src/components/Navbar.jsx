import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, LayoutDashboard, Compass, Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Explore', icon: Compass },
    { path: '/dashboard', label: 'Workspace', icon: LayoutDashboard },
  ];

  return (
    <header className="sticky top-0 w-full z-50 px-4 sm:px-8 py-3.5 backdrop-blur-lg bg-slate-950/70 border-b border-white/[0.04] transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Identity */}
        <Link to="/" className="flex items-center gap-3 group relative z-50">
          <div className="p-2 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-xl border border-blue-500/20 group-hover:border-blue-500/40 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all duration-300">
            <ShieldAlert size={20} className="text-blue-400 group-hover:rotate-6 transition-transform" />
          </div>
          <div>
            <span className="text-base font-extrabold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent tracking-wider block font-sans">
              TRINETHRA
            </span>
            <span className="block text-[9px] text-blue-500 tracking-[0.2em] uppercase font-mono font-bold leading-none mt-0.5">
              AI ANALYTICS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/40 border border-white/[0.05] p-1.5 rounded-full backdrop-blur-xl shadow-inner relative">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <span className={`relative px-4 py-2 rounded-full text-xs font-semibold tracking-wide flex items-center gap-2 transition-colors duration-300 cursor-pointer ${isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'}`}>
                  <Icon size={14} className={isActive ? 'text-blue-400' : 'text-slate-400'} />
                  {item.label}
                  
                  {isActive && (
                    <motion.span 
                      layoutId="desktop-nav-pill" 
                      className="absolute inset-0 bg-white/[0.06] border border-white/[0.05] rounded-full z-[-1]" 
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }} 
                    />
                  )}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop Action CTA */}
        <div className="hidden md:flex items-center">
          <Link to="/dashboard">
            <motion.button 
              whileHover={{ scale: 1.03, y: -1, boxShadow: '0 10px 20px -5px rgba(59,130,246,0.35)' }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl text-xs font-bold tracking-wide text-white border border-white/10 shadow-lg cursor-pointer flex items-center gap-1.5 group"
            >
              Launch Dashboard
              <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </motion.button>
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex md:hidden relative z-50">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="p-2 bg-slate-900/60 border border-white/[0.08] rounded-xl text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

      </div>

      {/* Mobile Sidebar/Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-slate-950/95 border-b border-white/[0.06] backdrop-blur-2xl px-5 py-6 md:hidden flex flex-col gap-5 z-40 shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path} onClick={() => setIsOpen(false)}>
                    <div className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border text-sm font-semibold tracking-wide transition-all ${isActive ? 'bg-blue-600/10 border-blue-500/20 text-white shadow-inner shadow-blue-500/5' : 'bg-white/[0.01] border-transparent text-slate-400'}`}>
                      <Icon size={16} className={isActive ? 'text-blue-400' : 'text-slate-500'} />
                      {item.label}
                      {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />}
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="border-t border-white/[0.05] pt-4 mt-1">
              <Link to="/dashboard" onClick={() => setIsOpen(false)}>
                <button className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl text-xs font-bold tracking-wide text-white flex items-center justify-center gap-2 border border-white/10">
                  Launch Dashboard
                  <ArrowRight size={14} />
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}