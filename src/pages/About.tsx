import React from 'react';
import { Award, Compass, Heart, Shield, Sparkles, Target, Zap, Waves, Battery } from 'lucide-react';

export default function About() {
  return (
    <div className="space-y-16 pt-16 relative animate-fade-in pb-16">
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-500/[0.02] rounded-full blur-3xl pointer-events-none" />

      {/* Hero Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 pt-8">
        <span className="text-[10px] text-emerald-700 font-mono uppercase tracking-widest inline-block bg-emerald-50 px-2.5 py-1 border border-emerald-100 rounded font-medium">
          Our Mandate
        </span>
        <h1 className="font-display font-medium text-4xl sm:text-5xl text-zinc-900 tracking-tight max-w-4xl mx-auto leading-tight">
          Engineering the <span className="text-emerald-650 font-semibold font-display">Electric Horizon</span>.
        </h1>
        <p className="font-sans text-zinc-500 text-xs sm:text-sm max-w-3xl mx-auto leading-relaxed">
          At AxiSense.io, we build the critical data infrastructure accelerating the global shift to sustainable mobility. We operate at the intersection of advanced hardware and cloud intelligence, fusing precise IoT sensors with powerful, real-time analytics.
        </p>
      </section>

      {/* Deep-dive pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <div className="space-y-6 font-sans">
          <h2 className="font-display font-medium text-xl sm:text-2xl text-zinc-900 tracking-tight">
            Optimizing Entire Energy Ecosystems
          </h2>
          <p className="text-xs text-zinc-650 leading-relaxed">
            We do not just track vehicles; we optimize entire energy ecosystems. By empowering innovators with our proprietary BMS and telematics solutions, AxiSense.io is setting the new standard for how the world monitors, manages, and moves electric energy securely.
          </p>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Governed by aerospace engineers, battery chemists, and cloud-native architects, our team translates complex thermodynamic chemistry signals into clean digital streams, creating an invulnerable link between physical chassis and central utility markets.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-zinc-200">
            <div className="space-y-1">
              <span className="text-[10px] text-zinc-500 font-mono block">ESTABLISHED</span>
              <span className="text-sm font-mono font-bold text-zinc-900 block font-sans">2026</span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-zinc-500 font-mono block">CORE TEAM INCEPTION</span>
              <span className="text-sm font-mono font-bold text-zinc-900 block font-sans">Silicon Valley & Munich</span>
            </div>
          </div>
        </div>

        {/* 3 Core pillars container */}
        <div className="space-y-4 font-sans">
          
          <div className="bg-white border border-zinc-200 p-5 rounded-2xl space-y-3 shadow-xs">
            <div className="flex items-center space-x-3 text-emerald-700">
              <div className="bg-emerald-50 border border-emerald-100 p-1.5 rounded-lg">
                <Shield size={15} />
              </div>
              <h4 className="font-display font-semibold text-xs sm:text-sm text-zinc-900">Aerospace-Grade Hardware Precision</h4>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed">
              We engineer physical sensory edge nodes and multi-panel shunts qualified under severe environmental stresses (-40°C to +85°C) to gather cell voltages with microsecond precision.
            </p>
          </div>

          <div className="bg-white border border-zinc-200 p-5 rounded-2xl space-y-3 shadow-xs">
            <div className="flex items-center space-x-3 text-emerald-700">
              <div className="bg-emerald-50 border border-emerald-100 p-1.5 rounded-lg">
                <Battery size={15} />
              </div>
              <h4 className="font-display font-semibold text-xs sm:text-sm text-zinc-900">Adaptive Edge-AI Cybernetics</h4>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Instead of relying exclusively on cloud layers, our firmware executes active computational models in-chassis, isolating anomalies and predicting impedance wear locally.
            </p>
          </div>

          <div className="bg-white border border-zinc-200 p-5 rounded-2xl space-y-3 shadow-xs">
            <div className="flex items-center space-x-3 text-emerald-700">
              <div className="bg-emerald-50 border border-emerald-100 p-1.5 rounded-lg">
                <Target size={15} />
              </div>
              <h4 className="font-display font-semibold text-xs sm:text-sm text-zinc-900">Grid-to-Cell Ecosystem Alignment</h4>
            </div>
            <p className="text-xs text-zinc-650 leading-relaxed">
              AxiSense bridges electrochemical cells directly with distributed microgrids. We orchestrate charging curves so fleet vehicles act as dynamic balance wheels.
            </p>
          </div>

        </div>

      </section>

      {/* Scientific Leadership Core Principles */}
      <section className="bg-zinc-50 p-10 border-t border-zinc-200 text-center space-y-5">
        <div className="max-w-3xl mx-auto space-y-3 font-sans">
          <h3 className="font-display font-medium text-lg sm:text-xl text-zinc-900">Rooted in Structural Integrity</h3>
          <p className="text-xs text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            "AxiSense operates on a foundational commitment to physics-perfect monitoring. We replace status-quo telemetry layers with complete real-time electrochemical and geographic nervous systems, empowering sustainable mobility operators with uncompromised clarity."
          </p>
          <p className="text-[10px] text-emerald-700 font-mono font-bold tracking-widest pt-2">
            — AxiSense Engineering Council
          </p>
        </div>
      </section>

    </div>
  );
}
