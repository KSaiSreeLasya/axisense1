import React, { useState } from 'react';
import { 
  Activity, 
  Battery, 
  LayoutDashboard, 
  Cpu, 
  Globe, 
  Zap, 
  ArrowUpRight, 
  CheckCircle, 
  ShieldAlert,
  Server
} from 'lucide-react';

export default function Solutions() {
  const [activeSolution, setActiveSolution] = useState<'bess' | 'telematics' | 'bms' | 'dashboards'>('bess');

  const solutionSpecs = {
    bess: {
      tags: ['State-of-Health Tracking', 'Thermal Runaway Mitigation', 'Microgrid Sync', 'Dynamic Dispatch Logs'],
      specs: [
        { name: 'Grid Response Time', value: '< 20ms bi-directional' },
        { name: 'Microgrid Inverter Sync', value: 'IEEE 1547 / UL 1741 SB Standards' },
        { name: 'Active Cooling Control', value: 'PID liquid cooling valve actuators' },
        { name: 'Supported Connectors', value: 'Modbus TCP / DNP3 / IEC 61850' }
      ]
    },
    telematics: {
      tags: ['Sub-second Geospatial', 'Dynamic Route Routing', 'State of Charge (SoC) Optimization'],
      specs: [
        { name: 'Telemetry Frequency', value: '10 Hz (10 samples/sec)' },
        { name: 'Hardware Interface', value: 'J1939 / CAN-FD / OBD-II Classic' },
        { name: 'Geospatial Resolution', value: 'GNSS multi-band (L1/L5) accurate to 0.4m' },
        { name: 'Edge RAM Memory Footprint', value: '128 MB micro-runtime isolated container' }
      ]
    },
    bms: {
      tags: ['Thermal balance shunt', 'Active Charge Re-distribution', 'Lithium Anode degradation tracking'],
      specs: [
        { name: 'Microcontroller Core', value: 'Dual Cortex-M7 running at 400MHz' },
        { name: 'Cell Monitoring Speed', value: 'Sub-millisecond multiplexed ADC scan' },
        { name: 'Isolation Rating', value: 'Up to 1500V DC continuous' },
        { name: 'Firmware Over-the-air (FOTA)', value: 'Diff-compression dual bank updates' }
      ]
    },
    dashboards: {
      tags: ['Distributed IoT Brokers', 'GraphQL Web APIs', 'Historic TSDB (Time Series Databases)', 'Carbon Offset Reporting'],
      specs: [
        { name: 'Ingestion Protocol', value: 'MQTT over TLS v1.3 / gRPC Streams' },
        { name: 'Data Pipeline Capacity', value: '5,000,000 events / second scaling cluster' },
        { name: 'Security Policy', value: 'OAuth 2.0 / OpenID / End-to-end telemetry signs' },
        { name: 'Cold-Storage Retention', value: 'Indefinite granular historical database archives' }
      ]
    }
  };

  return (
    <div className="space-y-16 pt-16 relative pb-16">
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-emerald-500/[0.02] rounded-full blur-3xl pointer-events-none" />

      {/* Solutions Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-[10px] text-emerald-700 font-mono uppercase tracking-widest inline-block bg-emerald-50 px-2.5 py-1 border border-emerald-100 rounded font-medium">
          Industrial Grade Offerings
        </span>
        <h1 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl text-zinc-900 tracking-tight max-w-3xl mx-auto">
          Grounding Energy Operations in <span className="text-emerald-650 font-semibold font-display">Technical Authority</span>
        </h1>
        <p className="font-sans text-zinc-500 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Deploy hardened, physical telemetry devices, dual-core BMS system modules, and hyper-scalable visual data grids engineered for heavy EV fleets and stationary utility battery setups.
        </p>
      </section>

      {/* Solutions Selector Navigation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap md:flex-nowrap border border-zinc-200 bg-zinc-100 p-1 rounded-xl max-w-4xl mx-auto gap-0.5 shadow-xs">
          <button
            onClick={() => setActiveSolution('bess')}
            className={`flex-1 py-3 px-2 text-center rounded-lg font-display text-xs font-semibold transition flex items-center justify-center gap-2 cursor-pointer ${
              activeSolution === 'bess' 
                ? 'bg-white text-emerald-750 border border-zinc-250/50 shadow-xs' 
                : 'text-zinc-650 hover:text-zinc-900'
            }`}
            id="sol-select-bess"
          >
            <Battery size={14} className={activeSolution === 'bess' ? 'text-emerald-600' : 'text-zinc-400'} />
            Grid-Scale BESS & ESS
          </button>
          
          <button
            onClick={() => setActiveSolution('telematics')}
            className={`flex-1 py-3 px-2 text-center rounded-lg font-display text-xs font-semibold transition flex items-center justify-center gap-2 cursor-pointer ${
              activeSolution === 'telematics' 
                ? 'bg-white text-emerald-750 border border-zinc-250/50 shadow-xs' 
                : 'text-zinc-650 hover:text-zinc-900'
            }`}
            id="sol-select-telematics"
          >
            <Activity size={14} className={activeSolution === 'telematics' ? 'text-emerald-600' : 'text-zinc-400'} />
            EV Fleet Telematics
          </button>
          
          <button
            onClick={() => setActiveSolution('bms')}
            className={`flex-1 py-3 px-2 text-center rounded-lg font-display text-xs font-semibold transition flex items-center justify-center gap-2 cursor-pointer ${
              activeSolution === 'bms' 
                ? 'bg-white text-emerald-750 border border-zinc-250/50 shadow-xs' 
                : 'text-zinc-650 hover:text-zinc-900'
            }`}
            id="sol-select-bms"
          >
            <Cpu size={14} className={activeSolution === 'bms' ? 'text-emerald-600' : 'text-zinc-400'} />
            Intelligent BMS
          </button>
          
          <button
            onClick={() => setActiveSolution('dashboards')}
            className={`flex-1 py-3 px-2 text-center rounded-lg font-display text-xs font-semibold transition flex items-center justify-center gap-2 cursor-pointer ${
              activeSolution === 'dashboards' 
                ? 'bg-white text-emerald-750 border border-zinc-250/50 shadow-xs' 
                : 'text-zinc-650 hover:text-zinc-900'
            }`}
            id="sol-select-dashboards"
          >
            <LayoutDashboard size={14} className={activeSolution === 'dashboards' ? 'text-emerald-600' : 'text-zinc-400'} />
            Unified Dashboards
          </button>
        </div>
      </section>

      {/* Focus Area Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid-Scale ESS & BESS Management */}
        {activeSolution === 'bess' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-[10px] text-emerald-700 font-mono tracking-widest uppercase block bg-emerald-50/50 border border-emerald-100/60 px-2 py-0.5 rounded w-max">Module 01 // Grid Integration Node</span>
              <h2 className="font-display font-medium text-2xl sm:text-3xl text-zinc-900 tracking-tight">
                Grid-Scale ESS & BESS Management
              </h2>
              
              <div className="space-y-4 font-sans">
                <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200">
                  <span className="font-mono text-xs text-emerald-700 font-bold uppercase tracking-wider">The Technology</span>
                  <p className="text-xs text-zinc-600 mt-2 leading-relaxed font-normal">
                    Active state-of-health tracking, thermal runaway mitigation, real-time energy dispatch logs, and sub-cycle microgrid synchronization. AxiSense handles heavy-duty grid connectivity natively.
                  </p>
                </div>

                <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200">
                  <span className="font-mono text-xs text-zinc-500 font-bold uppercase tracking-wider">The Benefit</span>
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed font-normal">
                    Secure solar & utility asset lifespan projection, predictive hazard isolation before temperature escalates, and robust grid peak shaving logic to optimize financial and physical yield.
                  </p>
                </div>
              </div>

              {/* Tag pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {solutionSpecs.bess.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-zinc-100 border border-zinc-200 text-[10px] text-zinc-600 font-mono font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Specs Card */}
            <div className="bg-white border border-zinc-200 rounded-xl p-6 space-y-6 shadow-xs">
              <div className="flex justify-between items-center text-xs font-mono border-b border-zinc-200 pb-3">
                <span className="text-zinc-800 font-semibold">AxiGrid BESS Controller Spec</span>
                <span className="text-emerald-700 font-semibold">STATUS: ONLINE</span>
              </div>

              <div className="space-y-4 font-sans text-xs">
                {solutionSpecs.bess.specs.map(spec => (
                  <div key={spec.name} className="flex justify-between items-center">
                    <span className="text-zinc-500">{spec.name}</span>
                    <span className="font-mono text-zinc-800 font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>

              <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-lg flex items-center justify-between">
                <div className="flex items-center space-x-3 text-xs">
                  <Server className="text-emerald-650" size={18} />
                  <div>
                    <span className="font-bold text-zinc-850 block font-mono">BESS Ingress Gateway</span>
                    <span className="text-[10px] text-zinc-500 font-sans">IEEE 1547 compliant</span>
                  </div>
                </div>
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            </div>
          </div>
        )}

        {/* EV Fleet Telematics */}
        {activeSolution === 'telematics' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-[10px] text-emerald-700 font-mono tracking-widest uppercase block bg-emerald-50/50 border border-emerald-100/60 px-2 py-0.5 rounded w-max">Module 02 // Vehicle Hardware Edge</span>
              <h2 className="font-display font-medium text-2xl sm:text-3xl text-zinc-900 tracking-tight">
                EV Fleet Telematics & IoT Tracking
              </h2>
              
              <div className="space-y-4 font-sans">
                <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200">
                  <span className="font-mono text-xs text-emerald-700 font-bold uppercase tracking-wider">The Technology</span>
                  <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                    High-frequency edge-node sensors delivering sub-second geospatial and vehicle health data. We deploy robust cellular (5G/LTE-M) and satellite backup systems to stream vital parameters continuously.
                  </p>
                </div>

                <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200">
                  <span className="font-mono text-xs text-zinc-500 font-bold uppercase tracking-wider">The Benefit</span>
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                    Absolute visibility. Monitor real-time state-of-charge (SoC), optimize routing dynamically, and deploy predictive maintenance schedules based on telemetry stress profiles to eliminate fleet downtime and extend vehicle utilization.
                  </p>
                </div>
              </div>

              {/* Tag pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {solutionSpecs.telematics.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-zinc-100 border border-zinc-200 text-[10px] text-zinc-650 font-mono font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Specs card */}
            <div className="bg-white border border-zinc-200 rounded-xl p-6 space-y-6 shadow-xs">
              <div className="flex justify-between items-center text-xs font-mono border-b border-zinc-200 pb-3">
                <span className="text-zinc-800 font-semibold">AxiEdge-v4 Receiver Specs</span>
                <span className="text-emerald-700 font-semibold">STATUS: PRODUCTION</span>
              </div>

              <div className="space-y-4 font-sans text-xs">
                {solutionSpecs.telematics.specs.map(spec => (
                  <div key={spec.name} className="flex justify-between items-center">
                    <span className="text-zinc-500">{spec.name}</span>
                    <span className="font-mono text-zinc-800 font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>

              <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-lg flex items-center justify-between">
                <div className="flex items-center space-x-3 text-xs">
                  <Server className="text-emerald-650" size={18} />
                  <div>
                    <span className="font-bold text-zinc-850 block font-mono">CAN-Bus Feed Tunnel</span>
                    <span className="text-[10px] text-zinc-550">Encrypted binary broker connected</span>
                  </div>
                </div>
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
              </div>
            </div>

          </div>
        )}

        {/* Intelligent BMS */}
        {activeSolution === 'bms' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-[10px] text-emerald-700 font-mono tracking-widest uppercase block bg-emerald-50/50 border border-emerald-100/60 px-2 py-0.5 rounded w-max">Module 03 // Microcontroller Firmware</span>
              <h2 className="font-display font-medium text-2xl sm:text-3xl text-zinc-900 tracking-tight">
                Intelligent Battery Management Systems (BMS)
              </h2>
              
              <div className="space-y-4 font-sans">
                <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200">
                  <span className="font-mono text-xs text-emerald-700 font-bold uppercase tracking-wider">The Technology</span>
                  <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                    Adaptive charging and power delivery algorithms integrated directly with continuous, cell-level electrochemical telemetry. AxiSense firmware manages voltage shunts at microsecond scale.
                  </p>
                </div>

                <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200">
                  <span className="font-mono text-xs text-zinc-500 font-bold uppercase tracking-wider">The Benefit</span>
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                    Peak performance and uncompromised safety. Our advanced BMS delivers granular diagnostics on pack thermal dynamics and voltage balancing, extending heavy-haul lithiated battery cycles up to 34% under severe weather and heavy payloads.
                  </p>
                </div>
              </div>

              {/* Tag pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {solutionSpecs.bms.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-zinc-100 border border-zinc-200 text-[10px] text-zinc-650 font-mono font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Specs card */}
            <div className="bg-white border border-zinc-200 rounded-xl p-6 space-y-6 shadow-xs">
              <div className="flex justify-between items-center text-xs font-mono border-b border-zinc-200 pb-3">
                <span className="text-zinc-800 font-semibold">AxiBMS Firmware v5.0 Spec Sheet</span>
                <span className="text-emerald-700 font-semibold">STATUS: CERTIFIED</span>
              </div>

              <div className="space-y-4 font-sans text-xs">
                {solutionSpecs.bms.specs.map(spec => (
                  <div key={spec.name} className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500">{spec.name}</span>
                    <span className="font-mono text-zinc-800 font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>

              <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-lg flex items-center justify-between">
                <div className="flex items-center space-x-3 text-xs">
                  <Zap className="text-emerald-650" size={18} />
                  <div>
                    <span className="font-bold text-zinc-850 block font-mono">Thermal Balancing Logic</span>
                    <span className="text-[10px] text-zinc-500 font-sans">Autonomous edge mitigation standard</span>
                  </div>
                </div>
                <span className="text-[10px] text-emerald-700 font-mono font-bold uppercase">COOPERATIVE OK</span>
              </div>
            </div>

          </div>
        )}

        {/* Unified Dashboards */}
        {activeSolution === 'dashboards' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-[10px] text-emerald-700 font-mono tracking-widest uppercase block bg-emerald-50/50 border border-emerald-100/60 px-2 py-0.5 rounded w-max">Module 04 // Real-time Ingestion Plane</span>
              <h2 className="font-display font-medium text-2xl sm:text-3xl text-zinc-900 tracking-tight">
                Unified Energy & Data Dashboards
              </h2>
              
              <div className="space-y-4 font-sans">
                <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200">
                  <span className="font-mono text-xs text-emerald-700 font-bold uppercase tracking-wider">The Technology</span>
                  <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                    Cloud-native telemetry platforms and web analytics pipelines engineered for massive stream ingestion. AxiSense dashboards compile geographical, chemical, and billing metrics on a single screen.
                  </p>
                </div>

                <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200">
                  <span className="font-mono text-xs text-zinc-500 font-bold uppercase tracking-wider">The Benefit</span>
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed font-sans">
                    Transform fragmented sensor feeds into actionable executive decisions. Track microgrid load interactions, map localized power usage trends, and automate optimal grid discharging profiles securely across thousands of EV terminals and BESS layouts.
                  </p>
                </div>
              </div>

              {/* Tag pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {solutionSpecs.dashboards.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-zinc-100 border border-zinc-200 text-[10px] text-zinc-650 font-mono font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Speeds */}
            <div className="bg-white border border-zinc-200 rounded-xl p-6 space-y-6 shadow-xs">
              <div className="flex justify-between items-center text-xs font-mono border-b border-zinc-200 pb-3">
                <span className="text-zinc-800 font-semibold">AxiCloud Ingest Pipeline</span>
                <span className="text-emerald-700 font-semibold text-xs animate-pulse">STATUS: SCALED ONLINE</span>
              </div>

              <div className="space-y-4 font-sans text-xs">
                {solutionSpecs.dashboards.specs.map(spec => (
                  <div key={spec.name} className="flex justify-between items-center">
                    <span className="text-zinc-500">{spec.name}</span>
                    <span className="font-mono text-zinc-800 font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>

              <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-lg flex items-center justify-between">
                <div className="flex items-center space-x-3 text-xs">
                  <LayoutDashboard className="text-emerald-650" size={18} />
                  <div>
                    <span className="font-bold text-zinc-850 block font-mono">Stream Socket Server</span>
                    <span className="text-[10px] text-zinc-500 font-sans">MQTT Secure Bridge active</span>
                  </div>
                </div>
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            </div>

          </div>
        )}

      </section>

    </div>
  );
}
