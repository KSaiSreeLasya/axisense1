import React, { useState } from 'react';
import { 
  Zap, 
  Cpu, 
  Eye, 
  Terminal, 
  ShieldCheck, 
  LineChart, 
  Activity, 
  ChevronRight,
  TrendingUp,
  BrainCircuit,
  Lock,
  Battery
} from 'lucide-react';

export default function InnovationLab() {
  const [activeResearchId, setActiveResearchId] = useState<string>('second-life');
  
  // Interactive Battery Anode Degradation Forecaster Calculator State
  const [cycles, setCycles] = useState<number>(350);
  const [chargeRate, setChargeRate] = useState<number>(1.2); // C-rate: e.g. 1.2C
  const [avgTemp, setAvgTemp] = useState<number>(32); // °C

  // Predict health based on inputs (simplified chemical formula model)
  const calculateDegradation = () => {
    const baseDegradationInCycles = (cycles / 3000) * 10; // e.g. 1.16%
    const thermalStressMultiplier = Math.max(1, (avgTemp - 25) * 0.12);
    const chargeRateStressMultiplier = Math.max(1, (chargeRate - 0.5) * 0.4);
    const calculatedSoh = 100 - (baseDegradationInCycles * thermalStressMultiplier * chargeRateStressMultiplier);
    
    // safety margins
    const sohClamped = Math.max(45, Math.min(100, calculatedSoh));
    const isAccelerated = thermalStressMultiplier > 1.3 || chargeRate > 1.0;
    
    return {
      soh: parseFloat(sohClamped.toFixed(2)),
      remainingCyclesTo80: Math.max(0, Math.round((sohClamped - 80) / (baseDegradationInCycles/cycles || 0.015) / (thermalStressMultiplier * chargeRateStressMultiplier))),
      riskRating: sohClamped > 90 ? 'Low Risk' : sohClamped > 80 ? 'Moderate Drift' : 'High Degradation Risk',
      isAccelerated
    };
  };

  const modelResult = calculateDegradation();

  const researchTopics = [
    {
      id: 'second-life',
      title: 'Second-Life BESS Deployment',
      short: 'Assessing retired EV batteries for stationary grid backups.',
      icon: Battery,
      bg: 'bg-white',
      border: 'border-emerald-100 text-emerald-700',
      description: 'We develop state-of-health modeling algorithms that evaluate retired EV train battery metrics, projecting their optimal capacity and safe configurations for repurposed stationary grid storage systems. By doing so, we double the lifecycle usage of lithium cells, optimizing sustainability budgets and ROI.',
      phase: 'Validation Phase // UL 1974 Testing Protocol',
      metrics: [
        { label: 'Evaluation Speed', value: '45 mins / pack' },
        { label: 'Lifecycle Accuracy', value: '98.4%' },
        { label: 'Repurpose Efficiency', value: '88.5% recovery' }
      ]
    },
    {
      id: 'v2g',
      title: 'V2G (Vehicle-to-Grid) Orchestration',
      short: 'Pioneering bi-directional energy flow protocols.',
      icon: Zap,
      bg: 'bg-white',
      border: 'border-emerald-100 text-emerald-700',
      description: 'We are dev-engineering frameworks that allow commercial EV hauling fleets to act as mobile, high-capacity grid stabilization storage batteries. By syncing fleet dispatch with utility aggregators, operators unlock high-yield revenue while stabilizing local grids during high-congestion periods.',
      phase: 'Pilot Phase // IEEE 1547.1 Compliant',
      metrics: [
        { label: 'Dispatch Precision', value: '1.4 seconds' },
        { label: 'Round-Trip Efficiency', value: '91.8%' },
        { label: 'Pilot Grid Capacity', value: '10.5 MW' }
      ]
    },
    {
      id: 'degradation',
      title: 'Predictive AI for Battery Degradation',
      short: 'Moving beyond raw sensors into structural predictions.',
      icon: BrainCircuit,
      bg: 'bg-white',
      border: 'border-emerald-100 text-emerald-700',
      description: 'By training complex machine learning layers on millions of thermal, voltage, and cycle profiles, we are designing predictive AI that maps cell impedance drift. Our systems predict thermal runaways and micro-short anomalies months before physical indicators trigger.',
      phase: 'Model Training Phase // PyTorch Neural Engine',
      metrics: [
        { label: 'Prediction Horizon', value: '6 Months' },
        { label: 'Anomaly Accuracy', value: '99.87%' },
        { label: 'Degradation Delta', value: '< 1.1% error' }
      ]
    },
    {
      id: 'edge-sec',
      title: 'Edge-AI & Cybersecurity',
      short: 'Quantum-resistant tunnels shield remote energy units.',
      icon: Lock,
      bg: 'bg-white',
      border: 'border-emerald-100 text-emerald-700',
      description: 'As critical energy assets and heavy fleets integrate deeply into cloud backends, shielding over-the-air (OTA) updates and CAN commands is highly structural. We fuse local edge computational inference with Kyber-based post-quantum cryptography (PQC) to shield rolling energy nodes and remote grid ports from physical and net intercepts.',
      phase: 'Simulation Phase // PQC Kyber-512 Standard',
      metrics: [
        { label: 'Edge Inference Overhead', value: '1.9 ms' },
        { label: 'Cryptographic strength', value: 'Kyber-512 Level' },
        { label: 'Local SoC Update Rate', value: '100 Hz' }
      ]
    }
  ];

  const currentTopic = researchTopics.find(t => t.id === activeResearchId) || researchTopics[0];

  return (
    <div className="space-y-16 pt-16 relative pb-16">
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-500/[0.02] rounded-full blur-3xl pointer-events-none" />

      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-[10px] text-emerald-700 font-mono uppercase tracking-widest inline-block bg-emerald-50 px-2.5 py-1 border border-emerald-100 rounded font-medium">
          AxiSense.io Frontier Lab
        </span>
        <h1 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl text-zinc-900 tracking-tight max-w-3xl mx-auto">
          Pioneering the Future of <span className="text-emerald-650 font-semibold font-display">Decentralized Energy Infrastructure</span>
        </h1>
        <p className="font-sans text-zinc-500 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Our specialized R&D programs operate at the physical boundaries of lithium battery state machines, distributed bi-directional orchestration, and edge security systems.
        </p>
      </section>

      {/* Main R&D Split Layout Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Topic List Selector */}
        <div className="lg:col-span-1 space-y-3">
          <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest pl-2">R&D Initiatives</h3>
          
          <div className="space-y-2">
            {researchTopics.map(topic => {
              const IconComp = topic.icon;
              const isSelected = activeResearchId === topic.id;
              
              return (
                <button
                  key={topic.id}
                  onClick={() => setActiveResearchId(topic.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center space-x-4 cursor-pointer ${
                    isSelected 
                      ? 'bg-emerald-50/50 border-emerald-250 text-emerald-850 shadow-xs' 
                      : 'bg-white border-zinc-200 hover:border-zinc-350 hover:bg-zinc-50/50'
                  }`}
                  id={`btn-rnd-topic-${topic.id}`}
                >
                  <div className={`w-8 h-8 rounded-lg border p-1 flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-white border-emerald-200 text-emerald-700' : 'bg-zinc-50 border-zinc-200 text-zinc-400'
                  }`}>
                    <IconComp size={15} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-xs sm:text-sm text-zinc-900">{topic.title}</h4>
                    <p className="text-[10px] text-zinc-500 mt-0.5 max-w-xs leading-normal font-sans">{topic.short}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Topic Deep Dive Panel */}
        <div className="lg:col-span-2 bg-white border border-zinc-200 p-6 sm:p-8 rounded-xl space-y-8 relative shadow-xs">
          
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-5">
            <div>
              <span className="text-[10px] font-mono text-emerald-700 uppercase tracking-widest bg-emerald-50 border border-emerald-100/60 px-2 py-0.5 rounded">{currentTopic.phase}</span>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-zinc-900 mt-2">{currentTopic.title}</h3>
            </div>
            <div className="px-2.5 py-1 rounded text-[10px] font-mono border uppercase tracking-wider bg-zinc-50 text-zinc-600 border-zinc-200">
              Exploratory Track
            </div>
          </div>

          <p className="text-xs text-zinc-600 leading-relaxed font-sans font-normal">
            {currentTopic.description}
          </p>

          {/* R&D Core Performance Metrics */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest">Key Performance Parameters Target</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {currentTopic.metrics.map(metric => (
                <div key={metric.label} className="bg-zinc-50 p-4 rounded-lg border border-zinc-200">
                  <span className="text-[10px] text-zinc-500 font-mono block">{metric.label}</span>
                  <span className="text-sm font-mono font-bold text-zinc-850 mt-1 block tracking-wider">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Special Interactive Simulation Block within the topic */}
          {currentTopic.id === 'degradation' && (
            <div className="border border-zinc-200 bg-zinc-50 rounded-xl p-5 space-y-4 font-sans text-xs">
              <div className="flex items-center space-x-2 text-xs font-mono text-emerald-700 uppercase font-semibold">
                <BrainCircuit size={13} />
                <span>Predictive Neural Engine Sandbox Emulator</span>
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Tweak operating parameters beneath to observe estimated State-of-Health (SoH) and projected remaining charge-discharge cycles calculated by our predictive AI algorithm.
              </p>

              {/* Calculator Sliders */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-4 rounded-lg border border-zinc-200">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-zinc-500 block">Accumulated Cycles: <span className="text-zinc-900 font-bold font-mono">{cycles}</span></label>
                  <input 
                    type="range" 
                    min="50" 
                    max="1500" 
                    step="50"
                    value={cycles} 
                    onChange={(e) => setCycles(Number(e.target.value))}
                    className="w-full accent-emerald-600 bg-zinc-100 rounded-full h-1 cursor-pointer"
                    id="slider-rnd-cycles"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-zinc-500 block">Fast Charge Peak: <span className="text-zinc-900 font-bold font-mono">{chargeRate} C</span></label>
                  <input 
                    type="range" 
                    min="0.2" 
                    max="3.0" 
                    step="0.1"
                    value={chargeRate} 
                    onChange={(e) => setChargeRate(Number(e.target.value))}
                    className="w-full accent-emerald-600 bg-zinc-100 rounded-full h-1 cursor-pointer"
                    id="slider-rnd-charge"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-zinc-500 block">Avg Ambient Temp: <span className="text-zinc-900 font-bold font-mono">{avgTemp}°C</span></label>
                  <input 
                    type="range" 
                    min="15" 
                    max="50" 
                    step="1"
                    value={avgTemp} 
                    onChange={(e) => setAvgTemp(Number(e.target.value))}
                    className="w-full accent-emerald-600 bg-zinc-100 rounded-full h-1 cursor-pointer"
                    id="slider-rnd-temp"
                  />
                </div>
              </div>

              {/* Model Outputs */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 bg-white rounded-lg border border-zinc-200">
                <div>
                  <span className="text-[10px] text-zinc-500 block">AI Forecast SOH</span>
                  <span className={`text-base font-mono font-extrabold ${modelResult.soh > 85 ? 'text-emerald-700' : 'text-amber-700'}`}>
                    {modelResult.soh}%
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-500 block font-sans">Cycles left to 80%</span>
                  <span className="text-base font-mono font-semibold text-zinc-850">
                    {modelResult.remainingCyclesTo80}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-zinc-500 block">Stability Classification</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-semibold ${
                    modelResult.riskRating.includes('Low') 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-150' 
                      : 'bg-amber-50 text-amber-705 border border-amber-150'
                  }`}>
                    {modelResult.riskRating}
                  </span>
                </div>
              </div>
            </div>
          )}

          {currentTopic.id === 'edge-sec' && (
            <div className="border border-zinc-200 bg-zinc-950 rounded-xl p-5 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 uppercase">
                <Terminal size={13} />
                <span>Quantum-Resistant Kyber OTA Decryption Shell (Sim)</span>
              </div>
              
              <div className="bg-black/40 p-3 rounded-lg border border-zinc-900 font-mono text-[10px] text-zinc-400 space-y-1 leading-relaxed">
                <p><span className="text-zinc-600">// Securing OTA transmission with lattice cryptographic nodes...</span></p>
                <p className="text-zinc-400"># Generating key pair (Kyber-512 level)... [OK]</p>
                <p className="text-emerald-400"># Encrypted Tunnel: [AxiSecureMesh-OTA-4109]</p>
                <p className="text-zinc-400"># Decrypting payload with quantum safe private key... success</p>
                <p className="text-white">&gt; VERDICT: Integrity certified. BMS firmware verified and flashed smoothly.</p>
              </div>
            </div>
          )}

        </div>

      </section>

    </div>
  );
}
