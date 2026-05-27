import React from 'react';
import { ArrowRight, Sparkles, Shield, Cpu, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import TelemetrySandbox from '../components/TelemetrySandbox';
import { PageId } from '../types';

interface HomeProps {
  setCurrentPage: (page: PageId) => void;
}

export default function Home({ setCurrentPage }: HomeProps) {
  return (
    <div className="space-y-16 md:space-y-20 relative pt-8 md:pt-12">
      
      {/* Background radial spotlights */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-500/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-64 right-1/4 w-96 h-96 bg-cyan-500/[0.02] rounded-full blur-3xl pointer-events-none" />

      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8 md:pt-16 space-y-6 md:space-y-8 relative">
        
        {/* Futuristic Badge */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center space-x-2 bg-emerald-50 px-3.5 py-1.5 rounded-md border border-emerald-100 text-[10px] md:text-[11px] text-emerald-750 font-mono tracking-wide mx-auto select-none"
        >
          <Sparkles size={11} className="text-emerald-650 animate-pulse" />
          <span>ESS / BESS Platform Core v4.1 Stable</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-medium text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-zinc-900 tracking-tight max-w-4xl mx-auto leading-tight sm:leading-none"
        >
          AxiSense.io | The Digital Nervous System for the <span className="text-emerald-600 font-semibold font-display">Energy Transition</span>.
        </motion.h1>

        {/* Sub-Headline */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-sans text-zinc-500 text-xs sm:text-sm md:text-base max-w-3xl mx-auto leading-relaxed"
        >
          High-fidelity IoT telematics, intelligent Battery Management Systems (BMS), and real-time energy analytics for next-generation electric mobility and stationary smart grids.
        </motion.p>

        {/* Interactive CTA buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 btn-container-hero"
        >
          <button
            onClick={() => setCurrentPage('solutions')}
            className="w-full sm:w-auto px-6 py-3.5 rounded-lg text-xs font-semibold tracking-wide bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/15 hover:shadow-emerald-600/25 transition-all duration-200 flex items-center justify-center gap-2 group font-display cursor-pointer"
            id="hero-cta-solutions"
          >
            Explore the Platform
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => setCurrentPage('innovation')}
            className="w-full sm:w-auto px-6 py-3.5 rounded-lg text-xs font-semibold tracking-wide bg-white border border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:bg-zinc-50 transition duration-200 flex items-center justify-center gap-2 font-display cursor-pointer"
            id="hero-cta-innovation"
          >
            View R&D Initiatives
          </button>
        </motion.div>

      </section>

      {/* 2. Interactive Simulation Sandbox Block */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
      >
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <h2 className="font-display font-medium text-lg sm:text-2xl text-zinc-900 tracking-tight">
            Interact with the Living Core Technology
          </h2>
          <p className="text-xs text-zinc-500 leading-relaxed max-w-xl mx-auto">
            Below is a real-time simulation of our active BMS cell cluster, global fleet telemetry mapping, and bi-directional V2G grid stabilizers. Toggle controls to stress-test our safeguards.
          </p>
        </div>

        <TelemetrySandbox />
      </motion.section>

      {/* 3. High-level Summary stats / Trust Indicators */}
      <section className="bg-white border-y border-zinc-200 py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          
          <div className="text-center space-y-1">
            <span className="text-xl sm:text-2xl md:text-3xl font-mono font-bold text-zinc-900 tracking-tight block">
              &lt; 100ms
            </span>
            <p className="text-[9px] md:text-xs text-zinc-400 font-mono uppercase tracking-wider block font-semibold">
              Vehicle-to-Cloud Latency
            </p>
          </div>

          <div className="text-center space-y-1 border-l border-zinc-100">
            <span className="text-xl sm:text-2xl md:text-3xl font-mono font-bold text-zinc-900 tracking-tight block">
              34% +
            </span>
            <p className="text-[9px] md:text-xs text-zinc-400 font-mono uppercase tracking-wider block font-semibold">
              Battery Cycle Life Extension
            </p>
          </div>

          <div className="text-center space-y-1 border-l border-zinc-100">
            <span className="text-xl sm:text-2xl md:text-3xl font-mono font-bold text-zinc-900 tracking-tight block">
              1.2 GW
            </span>
            <p className="text-[9px] md:text-xs text-zinc-400 font-mono uppercase tracking-wider block font-semibold">
              Managed Charging Capacity
            </p>
          </div>

          <div className="text-center space-y-1 border-l border-zinc-100">
            <span className="text-xl sm:text-2xl md:text-3xl font-mono font-bold text-zinc-900 tracking-tight block">
              99.99%
            </span>
            <p className="text-[9px] md:text-xs text-zinc-400 font-mono uppercase tracking-wider block font-semibold">
              Anomaly Detection Accuracy
            </p>
          </div>

        </div>
      </section>

      {/* 4. Core Mission Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-10 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center shadow-xs">
          <div className="space-y-4">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center">
              <Shield size={15} className="text-emerald-650" />
            </div>
            <h3 className="font-display font-medium text-lg sm:text-2xl text-zinc-900 tracking-tight leading-snug">
              Ensuring hardware security and computational isolation across localized microgrids
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed font-sans font-normal">
              Every telemetry node, active cell sensor, and intelligent charger binding coordinates through military-grade encryption keys. AxiSense.io delivers end-to-end zero-trust telematics from manufacture floor directly into production control systems.
            </p>
          </div>

          <div className="space-y-3 font-mono text-[10px] md:text-[11px] bg-zinc-950 p-4 sm:p-5 rounded-xl border border-zinc-900 relative shadow-lg overflow-x-auto">
            <div className="absolute top-3 right-3 flex space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
            </div>
            
            <p className="text-zinc-650 font-semibold">// Terminal Isolation Check</p>
            <p className="text-emerald-400 font-medium">&gt; axisense-core init --secure-mesh</p>
            <p className="text-zinc-400">Evaluating local device certificates... OK</p>
            <p className="text-zinc-500">Opening secure TLS tunnel: [tunnel://api.axisense.io:443]</p>
            <div className="flex items-center space-x-1.5 text-white">
              <span className="h-1 w-1 bg-emerald-500 rounded-full animate-ping" />
              <span>Connection optimized, cryptographic key handshake complete.</span>
            </div>
            <p className="text-zinc-650 pt-1">// Live stream telemetry packet structure parsed</p>
          </div>
        </div>
      </section>

    </div>
  );
}
