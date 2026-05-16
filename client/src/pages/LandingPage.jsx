import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, ArrowRight, Layers, Workflow, Sparkles } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden pb-16 md:pb-28 bg-slate-950 text-slate-100 min-h-screen selection:bg-blue-500/30">
      
      {/* Premium Minimal Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-70" />

      {/* Dynamic Smooth Floating Ambient Lighting Blobs */}
      <motion.div 
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -50, 30, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-1/4 w-[350px] md:w-[650px] h-[350px] md:h-[650px] bg-blue-600/10 rounded-full blur-[100px] md:blur-[140px] pointer-events-none" 
      />
      <motion.div 
        animate={{
          x: [0, -30, 50, 0],
          y: [0, 40, -40, 0],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 right-1/4 w-[300px] md:w-[550px] h-[300px] md:h-[550px] bg-purple-600/10 rounded-full blur-[100px] md:blur-[140px] pointer-events-none" 
      />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 md:pt-36 text-center relative z-10">
        
        {/* Glowing Badge Callout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-900/80 border border-blue-500/20 rounded-full mb-8 backdrop-blur-md shadow-lg shadow-blue-500/5"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="text-[10px] md:text-[11px] font-mono tracking-wider uppercase text-blue-300 font-extrabold flex items-center gap-1.5">
            <Sparkles size={11} className="text-blue-400" /> Trinethra Cognitive Core Engine V4
          </span>
        </motion.div>

        {/* Fixed Title Animation Sequence */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight max-w-5xl mx-auto leading-[1.1] md:leading-[1.05] mb-6 text-white"
        >
          Transform Unstructured Feedback Into{' '}
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent inline-block drop-shadow-xl pb-2">
            Structural Intelligence
          </span>
        </motion.h1>

        {/* Subtitle Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8, ease: "easeOut" }}
          className="text-slate-400 text-sm sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-10 px-2 font-normal"
        >
          Parse complex supervisor transcripts through automated neural parsing schemas. Instantly extract behavioral evidence, isolate operational metrics, and map task execution against permanent system architectures.
        </motion.p>

        {/* Action Call To Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8, ease: "easeOut" }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 px-4 max-w-md mx-auto sm:max-w-none"
        >
          <Link to="/dashboard" className="w-full sm:w-auto">
            <motion.button 
              whileHover={{ scale: 1.02, y: -2, boxShadow: "0 20px 30px -10px rgba(59, 130, 246, 0.35)" }} 
              whileTap={{ scale: 0.98 }} 
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 rounded-2xl text-xs md:text-sm font-bold tracking-wide text-white shadow-xl flex items-center justify-center gap-2 border border-white/10 cursor-pointer group transition-shadow"
            >
              Initialize Free Workspace 
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </motion.button>
          </Link>
          <a href="#features" className="w-full sm:w-auto">
            <motion.button 
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.2)', y: -2 }} 
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-8 py-4 bg-white/[0.01] border border-white/[0.08] text-slate-300 rounded-2xl text-xs md:text-sm font-semibold tracking-wide hover:text-white transition-all duration-200 cursor-pointer"
            >
              Explore Specifications
            </motion.button>
          </a>
        </motion.div>
      </section>

      {/* Grid Highlights Blueprint Panel */}
      <section id="features" className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 md:pt-40 relative z-10 scroll-mt-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono tracking-[0.2em] md:tracking-[0.3em] uppercase text-blue-400 font-bold mb-3"
          >
            Architecture Blueprint
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl sm:text-4xl font-bold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent"
          >
            ENGINE SPECIFICATIONS
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-xs sm:text-base px-4 mt-3"
          >
            Designed to run locally with zero cloud API dependency, ensuring total institutional data security.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 80 }}
            className="backdrop-blur-xl bg-slate-900/40 border border-white/[0.04] p-6 md:p-8 rounded-3xl relative overflow-hidden group hover:border-blue-500/30 hover:bg-slate-900/60 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-28 h-28 bg-blue-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-blue-500/10 transition-all duration-300" />
            <div className="p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20 text-blue-400 w-fit mb-6 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-300">
              <Layers size={22} />
            </div>
            <h4 className="text-base md:text-lg font-bold text-white mb-2.5">Layer 1 vs Layer 2 Segregation</h4>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Enforces clear evaluation scoring logic: cleanly separates standard daily task execution outputs from lasting, structural institutional assets.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 80, delay: 0.1 }}
            className="backdrop-blur-xl bg-slate-900/40 border border-white/[0.04] p-6 md:p-8 rounded-3xl relative overflow-hidden group hover:border-purple-500/30 hover:bg-slate-900/60 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-28 h-28 bg-purple-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-purple-500/10 transition-all duration-300" />
            <div className="p-3 bg-purple-500/10 rounded-2xl border border-purple-500/20 text-purple-400 w-fit mb-6 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-300">
              <Cpu size={22} />
            </div>
            <h4 className="text-base md:text-lg font-bold text-white mb-2.5">Local Inference Isolation</h4>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Powered by your local Ollama Llama 3.2 engine instance. Experience high-speed computing pipelines with zero external network connectivity requirements.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 80, delay: 0.2 }}
            className="backdrop-blur-xl bg-slate-900/40 border border-white/[0.04] p-6 md:p-8 rounded-3xl relative overflow-hidden group hover:border-emerald-500/30 hover:bg-slate-900/60 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-500/10 transition-all duration-300" />
            <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-emerald-400 w-fit mb-6 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all duration-300">
              <ShieldCheck size={22} />
            </div>
            <h4 className="text-base md:text-lg font-bold text-white mb-2.5">Structured Target JSON Mapping</h4>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Extracts data into explicit structural arrays, mapping operational performance scores, clear gap analysis matrices, and strategic follow-ups.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Structural Timeline Analytics Preview */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-24 md:pt-40 relative z-10">
        <div className="backdrop-blur-2xl bg-gradient-to-b from-slate-900/40 to-slate-950/20 border border-white/[0.04] p-6 sm:p-10 md:p-12 rounded-[24px] md:rounded-[32px] grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          
          <div className="space-y-4 md:space-y-6">
            <div className="px-2.5 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 font-mono text-[9px] md:text-[10px] uppercase tracking-widest rounded-md w-fit font-bold">
              Cognitive Framework Ruleset
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white leading-snug">
              The Sacrosanct Score 6 vs Score 7 Operational Threshold
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Our automated cognitive framework heavily guards the threshold dividing reliable task executioners from independent process architects.
            </p>
            <div className="space-y-3.5 font-sans pt-2">
              <div className="flex gap-3 items-start">
                <div className="w-5 h-5 flex-shrink-0 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 text-[10px] md:text-xs font-bold mt-0.5 font-mono">6</div>
                <p className="text-xs sm:text-sm text-slate-300"><strong className="text-white">Reliable Executor:</strong> Manages daily operational outputs perfectly, but relies on explicit top-down instruction paths.</p>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-5 h-5 flex-shrink-0 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-[10px] md:text-xs font-bold mt-0.5 font-mono">7</div>
                <p className="text-xs sm:text-sm text-slate-300"><strong className="text-white">Independent Architect:</strong> Proactively diagnoses hidden operational friction points and scales permanent institutional systems autonomously.</p>
              </div>
            </div>
          </div>
          
          {/* Aesthetic UI Preview Simulation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-slate-950/90 border border-white/[0.06] rounded-xl md:rounded-2xl p-4 md:p-6 font-mono text-[10px] md:text-[11px] text-slate-400 space-y-3 md:space-y-4 shadow-2xl relative"
          >
            <div className="flex justify-between items-center pb-2.5 border-b border-white/[0.05]">
              <span className="text-blue-400 flex items-center gap-1.5"><Workflow size={12}/> pipeline_telemetry.log</span>
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
            </div>
            <div className="space-y-2 overflow-x-auto whitespace-pre-wrap sm:whitespace-normal">
              <p className="text-slate-500"><span className="text-slate-600">[2026-05-16 08:29:43]</span> INFERENCE_REQUEST_RECEIVED</p>
              <p className="text-amber-400"><span className="text-slate-600">[LOGIC_CHECK]</span> Evaluating permanent systemic artifacts...</p>
              <p className="text-purple-400"><span className="text-slate-600">[PARSER]</span> Systemic tools absent -&gt; Scaling limited to Level 1 Execution</p>
              <p className="text-emerald-400 font-bold"><span className="text-slate-600">[RESPONSE_MATRIX]</span> Discharging JSON Data Schema Block -&gt; Status Code 200</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Action Prompt Callout */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 pt-24 md:pt-40 text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="p-6 sm:p-12 rounded-3xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border border-blue-500/10 relative overflow-hidden shadow-2xl shadow-blue-950/20"
        >
          {/* Subtle Accent Glow for Action Box */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight mb-3 md:mb-4 text-white">
            Ready to Run Structural Diagnostics?
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto mb-8">
            Launch your local parsing sandbox and run intensive supervisor reports through your terminal core.
          </p>
          <Link to="/dashboard">
            <motion.button 
              whileHover={{ scale: 1.03, backgroundColor: '#f8fafc', boxShadow: "0 15px 25px -5px rgba(255, 255, 255, 0.1)" }} 
              whileTap={{ scale: 0.97 }} 
              className="px-8 py-4 bg-white text-slate-950 font-bold rounded-xl text-xs tracking-wide shadow-lg cursor-pointer transition-all duration-200"
            >
              Access Workspace Portal
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}