import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, 
  Battery, 
  Zap, 
  Cpu, 
  TrendingUp, 
  ShieldAlert, 
  CheckCircle, 
  Play, 
  Pause, 
  Sliders, 
  RefreshCw 
} from 'lucide-react';
import { VehicleTelemetry, BMSCellData, GridAsset } from '../types';

export default function TelemetrySandbox() {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [simSpeed, setSimSpeed] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'bms' | 'fleet' | 'v2g'>('bms');
  
  // Custom states for telemetry dashboard
  const [vehicle, setVehicle] = useState<VehicleTelemetry>({
    id: 'AXI-EV-094',
    name: 'Class-8 Fleet Hauler',
    model: 'AxiMotive Heavy MD',
    soc: 68.4,
    soh: 96.8,
    temperature: 34.2,
    voltage: 398.6,
    current: 124.5,
    speed: 88,
    location: [37.7749, -122.4194],
    status: 'active',
    activeAlerts: [],
  });

  // 12-cell battery module model
  const [cells, setCells] = useState<BMSCellData[]>([
    { cellId: 1, voltage: 3.32, temperature: 31.4, resistance: 1.2 },
    { cellId: 2, voltage: 3.31, temperature: 31.8, resistance: 1.1 },
    { cellId: 3, voltage: 3.28, temperature: 33.6, resistance: 1.4 }, // slightly lower
    { cellId: 4, voltage: 3.32, temperature: 31.2, resistance: 1.2 },
    { cellId: 5, voltage: 3.33, temperature: 32.1, resistance: 1.1 },
    { cellId: 6, voltage: 3.25, temperature: 36.4, resistance: 1.8 }, // hot & unbalanced cell!
    { cellId: 7, voltage: 3.32, temperature: 31.5, resistance: 1.2 },
    { cellId: 8, voltage: 3.31, temperature: 31.9, resistance: 1.2 },
    { cellId: 9, voltage: 3.30, temperature: 32.4, resistance: 1.3 },
    { cellId: 10, voltage: 3.33, temperature: 31.1, resistance: 1.1 },
    { cellId: 11, voltage: 3.31, temperature: 31.7, resistance: 1.2 },
    { cellId: 12, voltage: 3.32, temperature: 31.6, resistance: 1.2 },
  ]);

  const [balancingActive, setBalancingActive] = useState<boolean>(true);
  const [cellFaultDetected, setCellFaultDetected] = useState<boolean>(true);

  // V2G grid state
  const [gridDemand, setGridDemand] = useState<number>(78); // % of grid capacity
  const [dispatchedEvs, setDispatchedEvs] = useState<number>(145);
  const [v2gPowerMW, setV2gPowerMW] = useState<number>(4.2);
  const [gridFrequencyHz, setGridFrequencyHz] = useState<number>(59.92);

  // Simulation loop
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      // 1. Update Vehicle Telemetry with noisy but logical fluctuations
      setVehicle(prev => {
        let newSoc = prev.soc - (prev.speed > 0 ? 0.02 * simSpeed : -0.01 * simSpeed);
        if (newSoc <= 5) {
          newSoc = 98; // simulated fast re-charge cycle
        }
        
        let newTemp = prev.temperature + (prev.current > 150 ? 0.05 : -0.03) * simSpeed;
        if (newTemp > 45) newTemp = 45;
        if (newTemp < 28) newTemp = 28;

        const currentSpeed = prev.speed + (Math.random() - 0.5) * 4 * simSpeed;
        const speedClamped = Math.max(70, Math.min(105, currentSpeed));

        const alerts = [];
        if (newTemp > 40) alerts.push('CH-06 High Temp Warning');
        if (newSoc < 15) alerts.push('Low SOC Threshold Action Required');

        return {
          ...prev,
          soc: parseFloat(newSoc.toFixed(2)),
          temperature: parseFloat(newTemp.toFixed(1)),
          speed: Math.round(speedClamped),
          current: Math.round(110 + Math.random() * 30),
          voltage: parseFloat((395 + (newSoc/100)*15 + (Math.random() - 0.5)).toFixed(1)),
          status: prev.temperature > 40 ? 'warning' : 'active',
          activeAlerts: alerts
        };
      });

      // 2. Update Cell-level BMS simulation
      setCells(prevCells => {
        return prevCells.map(cell => {
          let v = cell.voltage;
          let t = cell.temperature;

          // Discharging causes slight drops and minor temperature rise
          if (Math.random() > 0.4) {
            v -= (0.0005 * simSpeed);
            t += (0.05 * simSpeed * (cell.resistance * 0.8));
          }

          // Smart BMS balancing pulls cells together
          if (balancingActive) {
            const TARGET_V = 3.31;
            v += (TARGET_V - v) * 0.05 * simSpeed; // push towards median
            
            // Thermal cooling
            const TARGET_T = 31.5;
            t += (TARGET_T - t) * 0.06 * simSpeed;
          } else {
            // Unbalanced behaviour is exacerbated
            if (cell.cellId === 6) {
              v -= 0.001 * simSpeed; // discharges quicker due to internal resistance
              t += 0.15 * simSpeed;
            }
          }

          return {
            ...cell,
            voltage: parseFloat(v.toFixed(3)),
            temperature: parseFloat(t.toFixed(1)),
          };
        });
      });

      // 3. Update V2G Grid parameters
      setGridDemand(prev => {
        const delta = (Math.random() - 0.48) * 3 * simSpeed;
        const nextVal = Math.max(50, Math.min(98, prev + delta));
        return parseFloat(nextVal.toFixed(1));
      });

      setGridFrequencyHz(prev => {
        // frequency is inversely proportional to load, stabilization comes via V2G response
        const baseFreq = 60.0;
        const loadImpact = (gridDemand - 50) * 0.004;
        const v2gCorrection = (v2gPowerMW * 0.02);
        const actualFreq = baseFreq - loadImpact + v2gCorrection + (Math.random() - 0.5) * 0.01;
        return parseFloat(actualFreq.toFixed(3));
      });

    }, 800);

    return () => clearInterval(timer);
  }, [isPlaying, simSpeed, balancingActive, gridDemand, v2gPowerMW]);

  // Handle cell balancing toggle
  const toggleBalancing = () => {
    setBalancingActive(!balancingActive);
  };

  // Safe parameters check
  const maxCellTemp = Math.max(...cells.map(c => c.temperature));
  const minCellVolt = Math.min(...cells.map(c => c.voltage));
  const maxCellVolt = Math.max(...cells.map(c => c.voltage));
  const cellImbalance = parseFloat((maxCellVolt - minCellVolt).toFixed(3));

  return (
    <div id="telemetry-sandbox" className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xs backdrop-blur-md">
      {/* Simulation Header */}
      <div className="bg-zinc-50 px-6 py-4 border-b border-zinc-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <h3 className="font-display font-semibold text-zinc-900 tracking-wide text-sm md:text-base flex items-center gap-2">
            AIX-CORE™ Live Simulation Node
            <span className="font-mono text-xs px-2 py-0.5 bg-zinc-200 text-zinc-600 rounded">v3.42-Edge</span>
          </h3>
        </div>

        <div className="flex items-center space-x-4">
          {/* Controls */}
          <div className="flex items-center space-x-2 bg-zinc-100 rounded-lg p-1 border border-zinc-200">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-1.5 rounded transition cursor-pointer ${isPlaying ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'text-zinc-500 hover:text-zinc-900'}`}
              title={isPlaying ? "Pause Simulation" : "Start Simulation"}
              id="btn-play-pause"
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <button 
              onClick={() => {
                // reset cells
                setCells([
                  { cellId: 1, voltage: 3.32, temperature: 31.4, resistance: 1.2 },
                  { cellId: 2, voltage: 3.31, temperature: 31.8, resistance: 1.1 },
                  { cellId: 3, voltage: 3.28, temperature: 33.6, resistance: 1.4 },
                  { cellId: 4, voltage: 3.32, temperature: 31.2, resistance: 1.2 },
                  { cellId: 5, voltage: 3.33, temperature: 32.1, resistance: 1.1 },
                  { cellId: 6, voltage: 3.25, temperature: 36.4, resistance: 1.8 },
                  { cellId: 7, voltage: 3.32, temperature: 31.5, resistance: 1.2 },
                  { cellId: 8, voltage: 3.31, temperature: 31.9, resistance: 1.2 },
                  { cellId: 9, voltage: 3.30, temperature: 32.4, resistance: 1.3 },
                  { cellId: 10, voltage: 3.33, temperature: 31.1, resistance: 1.1 },
                  { cellId: 11, voltage: 3.31, temperature: 31.7, resistance: 1.2 },
                  { cellId: 12, voltage: 3.32, temperature: 31.6, resistance: 1.2 },
                ]);
              }}
              className="p-1.5 text-zinc-500 hover:text-zinc-900 transition cursor-pointer"
              title="Reset Simulation Data"
              id="btn-reset-telemetry"
            >
              <RefreshCw size={14} />
            </button>
          </div>

          <div className="flex items-center space-x-1.5">
            <span className="text-xs text-zinc-500 font-mono">Speed:</span>
            <select 
              value={simSpeed}
              onChange={(e) => setSimSpeed(Number(e.target.value))}
              className="bg-zinc-100 border border-zinc-200 text-xs rounded px-2 py-1 text-zinc-700 font-mono outline-none cursor-pointer"
              id="select-sim-speed"
            >
              <option value="0.5">0.5x</option>
              <option value="1">1.0x</option>
              <option value="2">2.0x</option>
              <option value="4">4.0x</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-200 bg-zinc-50/50">
        <button
          onClick={() => setActiveTab('bms')}
          className={`flex-1 py-3 text-center border-b-2 font-display text-xs md:text-sm font-medium transition flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'bms' 
              ? 'border-cyan-600 text-cyan-700 bg-white' 
              : 'border-transparent text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100/30'
          }`}
          id="tab-bms-sandbox"
        >
          <Cpu size={14} />
          BMS Cell Balancer
        </button>
        <button
          onClick={() => setActiveTab('fleet')}
          className={`flex-1 py-3 text-center border-b-2 font-display text-xs md:text-sm font-medium transition flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'fleet' 
              ? 'border-emerald-600 text-emerald-700 bg-white' 
              : 'border-transparent text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100/30'
          }`}
          id="tab-fleet-sandbox"
        >
          <Activity size={14} />
          Fleet Edge Telematics
        </button>
        <button
          onClick={() => setActiveTab('v2g')}
          className={`flex-1 py-3 text-center border-b-2 font-display text-xs md:text-sm font-medium transition flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'v2g' 
              ? 'border-amber-600 text-amber-700 bg-white' 
              : 'border-transparent text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100/30'
          }`}
          id="tab-v2g-sandbox"
        >
          <Zap size={14} />
          V2G Grid dispatch
        </button>
      </div>

      {/* Tab Panels */}
      <div className="p-6">
        
        {/* Panel 1: BMS Cell Balancer */}
        {activeTab === 'bms' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Telemetry Stats */}
              <div className="space-y-4 md:col-span-1">
                <div className="bg-zinc-50 rounded-xl p-4 border border-zinc-200">
                  <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block mb-1">State of Optimization</span>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-medium text-zinc-900 text-base">Active Cell Matrix</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${balancingActive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                      {balancingActive ? 'BALANCING AUTO' : 'BALANCING SUSPENDED'}
                    </span>
                  </div>

                  {/* Matrix Telemetry metrics */}
                  <div className="mt-4 space-y-3">
                    <div className="flex justify-between items-center text-xs border-b border-zinc-100 pb-2">
                      <span className="text-zinc-500">Volt Imbalance</span>
                      <span className={`font-mono font-semibold ${cellImbalance > 0.05 ? 'text-amber-600' : 'text-emerald-600'}`}>
                        {cellImbalance} V
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs border-b border-zinc-100 pb-2">
                      <span className="text-zinc-500">Peak Thermal Load</span>
                      <span className={`font-mono font-semibold ${maxCellTemp > 35 ? 'text-rose-600' : 'text-emerald-600'}`}>
                        {maxCellTemp.toFixed(1)} °C
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500">BMS Refresh Rate</span>
                      <span className="text-cyan-700 font-mono font-semibold">500 ms (Edge-AI)</span>
                    </div>
                  </div>
                </div>

                {/* Control Action */}
                <div className="bg-zinc-50 p-4 border border-zinc-200 rounded-xl space-y-3">
                  <h4 className="text-xs font-semibold text-zinc-800 font-display">Simulate Unbalance & Balancing</h4>
                  <p className="text-xs text-zinc-550 leading-relaxed">
                    By default, AxiSense active charge balancing shaves cell spikes and routes power dynamically. Disable balancing to watch Cell #6 degrade thermally.
                  </p>
                  <div className="pt-2 flex gap-2">
                    <button
                      onClick={toggleBalancing}
                      className={`w-full py-2 px-3 rounded-lg text-xs font-semibold tracking-wide border transition cursor-pointer ${
                        balancingActive 
                          ? 'bg-amber-600 hover:bg-amber-700 text-white border-amber-600' 
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
                      }`}
                      id="btn-toggle-balancing"
                    >
                      {balancingActive ? 'Disable Balancing (Force Stress)' : 'Enable Active Balancing'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Grid 12 Cell Cells Visuals */}
              <div className="md:col-span-2 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-650 font-mono flex items-center gap-2">
                    <Battery size={14} className="text-cyan-600" />
                    Continuous Cell Voltage & Temperature Matrices
                  </h4>
                  <span className="text-xs text-zinc-500 font-mono">Pack Module A10-B1</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {cells.map(cell => {
                    const isHot = cell.temperature > 35;
                    const isLow = cell.voltage < 3.28;
                    return (
                      <div 
                        key={cell.cellId} 
                        className={`p-3 rounded-xl border transition-all duration-300 ${
                          isHot 
                            ? 'bg-rose-50 border-rose-250 shadow-xs' 
                            : isLow 
                              ? 'bg-amber-50 border-amber-250 shadow-xs' 
                              : 'bg-zinc-50/50 border-zinc-200 hover:border-zinc-300'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[10px] font-mono text-zinc-500">Cell {String(cell.cellId).padStart(2, '0')}</span>
                          {isHot && (
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                          )}
                        </div>

                        {/* Voltage */}
                        <div className="flex items-baseline justify-between">
                          <span className="text-zinc-500 text-[10px]">Volt</span>
                          <span className={`font-mono text-xs font-semibold ${isLow ? 'text-amber-700' : isHot ? 'text-rose-700' : 'text-cyan-700'}`}>
                            {cell.voltage.toFixed(3)} V
                          </span>
                        </div>

                        {/* Temp bar */}
                        <div className="mt-2 space-y-1">
                          <div className="flex justify-between text-[8px] font-mono text-zinc-500">
                            <span>Thermal</span>
                            <span className={isHot ? 'text-rose-600' : 'text-zinc-500'}>{cell.temperature}°C</span>
                          </div>
                          {/* Percent bar visual representation */}
                          <div className="w-full bg-zinc-200 h-1 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${isHot ? 'bg-rose-500' : 'bg-emerald-500'}`}
                              style={{ width: `${Math.min(100, Math.max(10, (cell.temperature / 45) * 100))}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center space-x-4 bg-zinc-50 p-3 rounded-xl border border-zinc-200 text-xs">
                  <ShieldAlert className="text-amber-600 shrink-0" size={18} />
                  <div className="text-zinc-650">
                    <span className="text-amber-800 font-semibold uppercase font-display text-[10px] bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded mr-2">Predictive AI Node Status</span>
                    {cellImbalance > 0.05 
                      ? 'Warning: Volumetric balancing lag detected due to thermal delta in Cell #06. AI scheduler suggesting microsecond cooling shunt.'
                      : 'Pack operations healthy. High fidelity telemetry shows uniform voltage grids across solid-state matrices.'
                    }
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Panel 2: Fleet Edge Telematics */}
        {activeTab === 'fleet' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Left Column: Real-time Stats */}
              <div className="space-y-4">
                <div className="bg-zinc-55 p-5 rounded-xl border border-zinc-200">
                  <span className="text-xs text-zinc-500 uppercase tracking-widest font-mono block">Selected Vehicle Node</span>
                  <p className="font-display text-zinc-900 text-lg font-bold mt-1">{vehicle.name}</p>
                  <p className="text-xs text-zinc-500">{vehicle.model}</p>

                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="bg-white p-3 rounded-lg border border-zinc-200/70">
                      <span className="text-[10px] text-zinc-500 block font-mono">SOC (Charge)</span>
                      <span className="font-display font-bold text-emerald-700 text-lg font-mono">{vehicle.soc}%</span>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-zinc-200/70">
                      <span className="text-[10px] text-zinc-500 block font-mono">Health (SoH)</span>
                      <span className="font-display font-bold text-cyan-700 text-lg font-mono">{vehicle.soh}%</span>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-zinc-200/70">
                      <span className="text-[10px] text-zinc-500 block font-mono">Current Draw</span>
                      <span className="font-display font-semibold text-zinc-800 text-base font-mono">{vehicle.current} A</span>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-zinc-200/70">
                      <span className="text-[10px] text-zinc-500 block font-mono">Velocity</span>
                      <span className="font-display font-semibold text-zinc-800 text-base font-mono">{vehicle.speed} km/h</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-zinc-200 flex justify-between items-center text-xs">
                    <span className="text-zinc-500">Active Warning Signals</span>
                    <span className={`font-semibold ${vehicle.activeAlerts.length > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {vehicle.activeAlerts.length > 0 ? `${vehicle.activeAlerts.length} Warnings` : 'All Systems Nominal'}
                    </span>
                  </div>
                </div>

                {vehicle.activeAlerts.length > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <div className="flex items-start space-x-2">
                      <ShieldAlert className="text-amber-600 shrink-0 mt-0.5" size={16} />
                      <div className="text-xs">
                        <p className="text-amber-800 font-semibold font-display">Active Alert Diagnostic Log:</p>
                        <ul className="list-disc pl-4 mt-1 text-amber-900 font-mono text-[11px] space-y-1">
                          {vehicle.activeAlerts.map((alt, idx) => (
                            <li key={idx}>{alt}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Interactive Geospatial Path Sandbox */}
              <div className="md:col-span-2 space-y-4">
                <div className="flex justify-between items-center text-xs text-zinc-500 uppercase tracking-wider font-mono">
                  <span>Microsecond Geospatial Edge Tracking Trace</span>
                  <span className="text-emerald-600">LIVE FEED ON SUB-SECONDS</span>
                </div>
                
                {/* Simulated Map Visual */}
                <div className="relative bg-zinc-100 h-64 rounded-xl border border-zinc-200 overflow-hidden flex flex-col items-center justify-center">
                  
                  {/* Digital Canvas Drawing Route */}
                  <svg className="absolute inset-0 w-full h-full opacity-60 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    {/* Custom road networks */}
                    <path d="M 50 120 Q 150 50 250 180 T 450 130 T 650 90" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="6" strokeLinecap="round" />
                    <path d="M 50 120 Q 150 50 250 180 T 450 130 T 650 90" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="6 4" strokeLinecap="round" />
                    
                    <path d="M 120 20 Q 220 240 380 60 T 580 200" fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth="4" />
                    <path d="M 10 200 L 700 200" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="10" />
                    
                    {/* Pulsing radar point for Vehicle Active node */}
                    <circle cx="285" cy="168" r="16" fill="rgba(16, 185, 129, 0.08)" className="animate-ping" />
                    <circle cx="285" cy="168" r="6" fill="#10b981" />
                    <text x="300" y="172" fill="#27272a" fontSize="10" fontFamily="var(--font-mono)" fontWeight="bold">AXI-EV-094</text>
                  </svg>

                  {/* Grid HUD Overlap overlays */}
                  <div className="absolute top-4 left-4 bg-white/95 p-2.5 rounded border border-zinc-200 text-[10px] font-mono text-zinc-600 leading-tight backdrop-blur shadow-xs">
                    <p className="text-zinc-950 font-semibold">EDGE LOCATOR</p>
                    <p>LAT: 37° 46' 29.6" N</p>
                    <p>LNG: 122° 25' 09.8" W</p>
                    <p className="text-emerald-700 mt-1">SATELLITE SYNC: 11 SAT</p>
                  </div>

                  <div className="absolute bottom-4 right-4 bg-white/95 p-2.5 rounded border border-zinc-200 text-[10px] font-sans text-zinc-600 backdrop-blur shadow-xs max-w-sm">
                    <span className="font-semibold text-zinc-950 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full animate-pulse" />
                      Dynamic Edge Inference
                    </span>
                    <p className="mt-1 text-[11px] text-zinc-500">
                      AxiSense hardware parses terrain grade to adjust regenerative braking and predict state-of-charge with 99.8% precision.
                    </p>
                  </div>
                  
                  {/* Decorative compass HUD */}
                  <div className="absolute top-4 right-4 text-[10px] font-mono text-zinc-400">
                    <div>N 0° 34'</div>
                    <div className="h-10 w-0.5 bg-zinc-300 mx-auto my-1" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Panel 3: V2G Grid dispatch */}
        {activeTab === 'v2g' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Controls and Knobs */}
              <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200 space-y-4">
                <h4 className="font-display font-semibold text-zinc-900 text-sm">V2G Orchestration Settings</h4>
                <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                  During peak demand hours on local grids, fleet vehicles can act as decentralized power plants. Stabilize grid loads using our dynamic bi-directional scheduling tools.
                </p>

                <div className="space-y-3 pt-2">
                  <div>
                    <div className="flex justify-between text-xs font-mono font-semibold mb-1 text-zinc-650">
                      <span>Grid Storage Dispatch</span>
                      <span className="text-amber-700 font-bold">{v2gPowerMW} MW</span>
                    </div>
                    <input 
                      type="range" 
                      min="1.0" 
                      max="12.0" 
                      step="0.5"
                      value={v2gPowerMW}
                      onChange={(e) => setV2gPowerMW(parseFloat(e.target.value))}
                      className="w-full accent-amber-600 bg-zinc-200 rounded-full h-1.5 cursor-pointer"
                      id="range-v2g-power"
                    />
                    <div className="flex justify-between text-[9px] text-zinc-400 font-mono mt-1">
                      <span>1.0 MW</span>
                      <span>12.0 MW (Peak capacity)</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono font-semibold mb-1 text-zinc-650">
                      <span>EV Dispatched Nodes</span>
                      <span className="text-cyan-705 font-bold">{dispatchedEvs} Trucks connected</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="500" 
                      step="10"
                      value={dispatchedEvs}
                      onChange={(e) => {
                        setDispatchedEvs(parseInt(e.target.value));
                        // dynamically adjust general dispatched MW scale proportionally but loosely
                        setV2gPowerMW(parseFloat(Math.max(1, Math.min(12, (parseInt(e.target.value) * 0.03))).toFixed(1)));
                      }}
                      className="w-full accent-cyan-600 bg-zinc-200 rounded-full h-1.5 cursor-pointer"
                      id="range-evs-dispatched"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-200 text-xs">
                  <span className="text-zinc-500 font-mono block uppercase tracking-wider text-[10px]">Fleet Operator Profit Yield</span>
                  <div className="text-lg font-bold font-mono text-emerald-700 mt-1">
                    +${(v2gPowerMW * 85).toFixed(0)} <span className="text-zinc-500 text-xs font-normal">/ hour net gain</span>
                  </div>
                </div>
              </div>

              {/* Grid load visual graphs */}
              <div className="md:col-span-2 space-y-4">
                <div className="bg-white p-5 rounded-xl border border-zinc-200 space-y-4 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
                      Dynamic Load Curvature & V2G Stabilization Loop
                    </h4>
                    
                    <div className="flex items-center space-x-4 text-xs font-mono">
                      <span className="flex items-center gap-1.5 text-rose-500">
                        <span className="w-2 h-2 rounded-full bg-rose-500" /> Grid Demand: {gridDemand}%
                      </span>
                      <span className="flex items-center gap-1.5 text-emerald-600">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" /> Freq: {gridFrequencyHz} Hz
                      </span>
                    </div>
                  </div>

                  {/* Curvature Visualizations */}
                  <div className="h-44 bg-zinc-50 rounded-lg p-3 border border-zinc-200 flex items-end justify-between relative">
                    
                    {/* Center line representation */}
                    <div className="absolute top-1/2 left-0 right-0 border-t border-dashed border-zinc-200 z-0" />
                    
                    {/* Simulated vertical chart bars */}
                    <div className="absolute inset-x-0 bottom-4 top-4 flex justify-between items-end z-1 px-4">
                      {Array.from({ length: 24 }).map((_, i) => {
                        const isPast = i < 15;
                        const isPeak = i >= 15 && i <= 20;
                        const v2gDispEffect = isPeak ? (v2gPowerMW * 1.5) : 0;
                        const baselineLoad = 40 + Math.sin(i / 3) * 20 + (isPeak ? 25 : 0);
                        const optimizedLoad = Math.max(10, baselineLoad - v2gDispEffect);

                        return (
                          <div key={i} className="w-2.5 h-full flex flex-col justify-end space-y-1 group relative">
                            {/* Demand visual bar chart */}
                            <div 
                              className={`rounded-t transition-all duration-500 ${
                                isPeak 
                                  ? 'bg-rose-500/20 group-hover:bg-rose-500/35' 
                                  : 'bg-zinc-200 group-hover:bg-zinc-350'
                              }`} 
                              style={{ height: `${baselineLoad}%` }} 
                            />
                            {/* Net optimized load under active balancing */}
                            <div 
                              className="absolute bottom-0 left-0 right-0 bg-emerald-500 rounded-t transition-all duration-500" 
                              style={{ height: `${optimizedLoad}%` }} 
                            />
                            
                            {/* Hover tooltip */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-zinc-900 border border-zinc-950 text-white text-[9px] font-mono p-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none z-10 shadow">
                              Hour: {i}:00 <br/>
                              Base: {baselineLoad.toFixed(0)}kW <br/>
                              Net: {optimizedLoad.toFixed(0)}kW
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Peak hour overlay */}
                    <div className="absolute right-[20%] left-[65%] top-1 bottom-1 bg-yellow-550/[0.03] border-x border-dashed border-yellow-500/20 flex items-center justify-center pointer-events-none">
                      <span className="text-[10px] text-yellow-600 font-mono tracking-widest uppercase rotate-90 sm:rotate-0">Peak Grid Pricing Window</span>
                    </div>

                    <div className="absolute top-2 left-3 bg-white border border-zinc-200 text-[9px] text-zinc-550 font-mono px-1.5 py-0.5 rounded shadow-xs">
                      GREEN: Optimized Node Consumption / AMBER: Discharged Feedback to Power Grid
                    </div>
                  </div>

                  <div className="flex justify-between items-center bg-zinc-50 p-3 rounded-lg border border-zinc-200 text-[11px] text-zinc-600">
                    <div className="flex items-center space-x-2">
                      <span className={`w-2 h-2 rounded-full ${gridFrequencyHz < 59.95 ? 'bg-amber-400 animate-pulse' : 'bg-emerald-500'}`} />
                      <span>Grid Frequency Stability: {gridFrequencyHz < 59.95 ? 'Dynamic Mitigation active' : 'Stable'}</span>
                    </div>
                    <span>Net Grid Offset Rate: -{v2gPowerMW.toFixed(1)} MW / SEC</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
