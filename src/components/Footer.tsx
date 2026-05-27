import React from 'react';
import { Cpu, ArrowUpRight, ShieldCheck, Mail, Globe, Sparkles } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  return (
    <footer className="bg-zinc-100 border-t border-zinc-200 mt-20">
      
      {/* Dynamic CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-zinc-200">
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-zinc-200 overflow-hidden relative flex flex-col md:flex-row items-center justify-between gap-8 shadow-xs">
          {/* Subtle Ambient light behind */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-80 h-32 bg-emerald-500/[0.04] blur-3xl pointer-events-none" />
          
          <div className="space-y-3 max-w-2xl text-center md:text-left">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-zinc-900 tracking-tight">
              Ready to power your infrastructure with precision data?
            </h3>
            <p className="text-sm text-zinc-550 max-w-xl">
              Integrate AxiSense high-fidelity telematics, predictive BMS, and edge energy analytics into your commercial EV assets today.
            </p>
          </div>
 
          <button 
            onClick={() => setCurrentPage('contact')}
            className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-lg text-sm transition-all duration-200 flex items-center gap-2 group shadow-sm cursor-pointer"
            id="footer-action-cta"
          >
            Connect with AxiSense Engineering
            <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
 
      {/* Main Footer Sitemap Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand identity column */}
        <div className="space-y-4">
          <div 
            onClick={() => setCurrentPage('home')}
            className="flex items-center space-x-2.5 cursor-pointer group w-fit"
            id="footer-logo"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <Cpu size={16} className="text-emerald-600" />
            </div>
            <span className="font-display font-semibold text-zinc-900 tracking-wide">AxiSense.io</span>
          </div>
          <p className="text-xs text-zinc-550 leading-relaxed font-sans">
            AxiSense.io is engineering the electric horizon with precise edge telematics and intelligent Battery Management Systems (BMS) for next-generation fleets and smart energy grids.
          </p>
          <div className="flex items-center space-x-3 text-xs text-zinc-500 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Systems Online UTC 2026</span>
          </div>
        </div>
 
        {/* Links Column 1: Core Offering */}
        <div>
          <h4 className="font-display text-zinc-900 text-xs font-semibold uppercase tracking-wider mb-4">Core Offerings</h4>
          <ul className="space-y-2.5 text-xs text-zinc-600">
            <li>
              <button onClick={() => setCurrentPage('solutions')} className="hover:text-emerald-600 transition duration-200 cursor-pointer text-left" id="footer-link-bms">
                Intelligent BMS
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('solutions')} className="hover:text-emerald-600 transition duration-200 cursor-pointer text-left" id="footer-link-telematics">
                EV Fleet Telematics
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('solutions')} className="hover:text-emerald-600 transition duration-200 cursor-pointer text-left" id="footer-link-analytics">
                Core Energy Dashboards
              </button>
            </li>
          </ul>
        </div>
 
        {/* Links Column 2: Frontier research */}
        <div>
          <h4 className="font-display text-zinc-900 text-xs font-semibold uppercase tracking-wider mb-4">Innovation & R&D</h4>
          <ul className="space-y-2.5 text-xs text-zinc-600">
            <li>
              <button onClick={() => setCurrentPage('innovation')} className="hover:text-emerald-600 transition duration-200 cursor-pointer text-left" id="footer-link-v2g">
                Vehicle-to-Grid (V2G)
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('innovation')} className="hover:text-emerald-600 transition duration-200 cursor-pointer text-left" id="footer-link-degradation">
                Predictive AI Analytics
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('innovation')} className="hover:text-emerald-600 transition duration-200 cursor-pointer text-left" id="footer-link-edge">
                Autonomy Edge processing
              </button>
            </li>
          </ul>
        </div>
 
        {/* Links Column 3: Global navigation & contact details */}
        <div>
          <h4 className="font-display text-zinc-900 text-xs font-semibold uppercase tracking-wider mb-4">Company Map</h4>
          <ul className="space-y-2.5 text-xs text-zinc-600">
            <li>
              <button onClick={() => setCurrentPage('about')} className="hover:text-emerald-600 transition duration-200 cursor-pointer text-left" id="footer-link-about">
                About Our Mission
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('use-cases')} className="hover:text-emerald-600 transition duration-200 cursor-pointer text-left" id="footer-link-uses">
                Target Industries
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('api')} className="hover:text-emerald-600 transition duration-200 cursor-pointer text-left" id="footer-link-api">
                Developer API
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage('contact')} className="hover:text-emerald-600 transition duration-200 cursor-pointer text-left" id="footer-link-contact">
                Contact Engineering
              </button>
            </li>
          </ul>
        </div>
      </div>
 
      {/* Compliance Legal Bar */}
      <div className="bg-zinc-200/50 py-8 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500 font-mono">
          <div>
            © 2026 AxiSense.io. All Rights Reserved. Fully Encrypted Edge Hubs.
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            <span className="flex items-center gap-1 text-[10px] text-zinc-650 bg-white px-2 py-0.5 rounded border border-zinc-200">
              <ShieldCheck size={12} className="text-emerald-600" />
              SOC2 Type II Compliant
            </span>
            <span className="hover:text-zinc-800 transition cursor-pointer">Privacy Policy</span>
            <span className="text-zinc-300">|</span>
            <span className="hover:text-zinc-800 transition cursor-pointer">Terms of Service</span>
            <span className="text-zinc-300">|</span>
            <span className="hover:text-zinc-800 transition cursor-pointer">Security Compliance</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
