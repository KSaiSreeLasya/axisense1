import React, { useState } from 'react';
import { 
  Truck, 
  Settings, 
  HelpCircle, 
  ShieldCheck, 
  DollarSign, 
  Zap, 
  Award, 
  Compass, 
  Users, 
  TrendingUp,
  Cpu,
  RefreshCw,
  BarChart2,
  Building,
  Radio
} from 'lucide-react';

export default function UseCases() {
  const [activeSegment, setActiveSegment] = useState<'fleet' | 'oem' | 'facility' | 'grid'>('fleet');

  // Simulation parameters for interactive calculators
  const [fleetSize, setFleetSize] = useState<number>(45);
  const [oemProduction, setOemProduction] = useState<number>(12000);
  const [facilityLoad, setFacilityLoad] = useState<number>(850); // kW
  const [gridCapacity, setGridCapacity] = useState<number>(250); // MW

  // Segment characteristics and data
  const segments = {
    fleet: {
      id: 'fleet',
      title: 'EV Fleet Operators',
      tagline: 'Route-aware charging integration, continuous safety diagnostics.',
      headline: 'Route-Aware Integration & Real-Time Security Diagnostics',
      body: 'Trucking organizations and transit systems deploying heavy electric vehicles need to optimize routing intervals and protect active cells. AxiSense.io integrates telemetry routes with real-time temperature indicators, checking electrochemical cells every sub-second to secure fleets and optimize operational timelines.',
      icon: Truck,
      color: 'emerald',
      outcomes: [
        { label: 'Asset Cycle Lifespan Gain', value: '+34%' },
        { label: 'Route Charging Saved', value: '-22% dynamically' },
        { label: 'Diagnostic Coverage', value: '100% cell-level' }
      ]
    },
    oem: {
      id: 'oem',
      title: 'Automotive OEMs',
      tagline: 'API accessibility, custom firmware orchestration.',
      headline: 'High-Throughput API Accessibility & Custom Firmware Orchestration',
      body: 'Automotive developers require unified programmatic entry points and reliable ways to push firmware to EV units. AxiSense enables direct hardware-level telemetry, robust API routes for custom control, and safe over-the-air firmware updates to optimize battery behavior during assembly and on the road.',
      icon: Cpu,
      color: 'emerald',
      outcomes: [
        { label: 'Engineering Hours Cut', value: '-65% saved' },
        { label: 'API Connection Latency', value: '< 15ms latency' },
        { label: 'Asset Diagnostics SDK', value: 'Drop-in Ready' }
      ]
    },
    facility: {
      id: 'facility',
      title: 'Commercial & Industrial Facilities',
      tagline: 'High-efficiency peak shaving, automated solar integration buffers.',
      headline: 'High-Efficiency Peak Shaving & Fully Automated Solar Buffers',
      body: 'Manufacturing complexes and distribution centers struggle with peak electricity tariffs and solar curtailment. AxiSense integrates local battery systems with live microgrid telemetry, releasing power to shave grid spikes and storing solar excess dynamically to guarantee clean, cost-efficient operations.',
      icon: Building,
      color: 'emerald',
      outcomes: [
        { label: 'Peak Grid Shaving Tariff', value: 'Up to 40%' },
        { label: 'Solar Output Utilized', value: '99.2% rate' },
        { label: 'Microgrid Transition Time', value: '< 80 milliseconds' }
      ]
    },
    grid: {
      id: 'grid',
      title: 'Utility Grids & Solar Farms',
      tagline: 'Frequency response, wholesale market dispatch synchronizations.',
      headline: 'Ultra-Fast Frequency Response & Wholesale Market Dispatch Sync',
      body: 'As unstable renewable inputs overload local transformers, utilities require sub-second grid stabilization. AxiSense coordinates millions of distributed mobile and stationary batteries, responding to grid frequency anomalies instantly and syncing with energy markets for lucrative dispatch yield.',
      icon: Zap,
      color: 'emerald',
      outcomes: [
        { label: 'Frequency Response Speed', value: '< 120ms standard' },
        { label: 'Wholesale Arbitrage Gain', value: '+28% energy yield' },
        { label: 'Coordinated V2G Nodes', value: 'Unbounded scale' }
      ]
    }
  };

  const currentSegment = segments[activeSegment];

  return (
    <div className="space-y-16 pt-16 relative pb-16">
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-emerald-500/[0.02] rounded-full blur-3xl pointer-events-none" />

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-[10px] text-emerald-700 font-mono uppercase tracking-widest inline-block bg-emerald-50 px-2.5 py-1 border border-emerald-100 rounded font-medium">
          Market Applications
        </span>
        <h1 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl text-zinc-900 tracking-tight max-w-3xl mx-auto">
          Tailored High-Fidelity <span className="text-emerald-650 font-semibold font-display">Energy Use Cases</span>
        </h1>
        <p className="font-sans text-zinc-500 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Discover how fleet managers, automotive engineers, facility developers, and smart grid utilities leverage AxiSense IoT nodes to maximize efficiency and extend asset lifecycle.
        </p>
      </section>

      {/* 4 Pillars Grid Selector */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.values(segments).map((seg) => {
          const IconComp = seg.icon;
          const isSelected = activeSegment === seg.id;
          return (
            <button
              key={seg.id}
              onClick={() => setActiveSegment(seg.id as any)}
              className={`text-left p-5 rounded-xl border transition-all duration-200 flex flex-col justify-between h-48 cursor-pointer ${
                isSelected
                  ? 'bg-emerald-50/50 border-emerald-200 shadow-xs text-emerald-850'
                  : 'bg-white border-zinc-200 hover:border-zinc-350 hover:bg-zinc-50/50 text-zinc-600'
              }`}
              id={`btn-use-case-${seg.id}`}
            >
              <div className="space-y-3 w-full font-sans">
                <div className={`w-8 h-8 rounded-lg p-1.5 flex items-center justify-center shrink-0 border ${
                  isSelected ? 'bg-white border-emerald-200 text-emerald-700' : 'bg-zinc-50 border-zinc-200 text-zinc-400'
                }`}>
                  <IconComp size={15} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-xs sm:text-sm text-zinc-905">{seg.title}</h3>
                  <p className="text-[10px] text-zinc-500 mt-1 leading-normal line-clamp-2">
                    {seg.tagline}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-medium text-emerald-700 flex items-center gap-1.5 self-end">
                See System
                <Compass size={11} />
              </span>
            </button>
          );
        })}
      </section>

      {/* Segment Deep Dive Panel & Value Predictor */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-5 gap-10 items-center shadow-xs">
          
          {/* Deep copy */}
          <div className="lg:col-span-3 space-y-6">
            <span className="text-[10px] text-emerald-700 font-mono tracking-widest block uppercase bg-emerald-50 border border-emerald-100/60 px-2.5 py-0.5 rounded w-max">Segment Focus // {currentSegment.title}</span>
            <h2 className="font-display font-medium text-xl sm:text-2xl text-zinc-900 tracking-tight">{currentSegment.headline}</h2>
            <p className="text-xs text-zinc-600 leading-relaxed font-sans">{currentSegment.body}</p>

            {/* Calculated outcomes cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-zinc-200 font-sans">
              {currentSegment.outcomes.map(out => (
                <div key={out.label} className="space-y-1">
                  <span className="text-[10px] text-zinc-500 font-mono block">{out.label}</span>
                  <span className="text-sm font-mono font-bold text-zinc-850 tracking-wide">{out.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Calculator Simulator right inside Use Cases */}
          <div className="lg:col-span-2 bg-zinc-50 p-6 rounded-xl border border-zinc-200 space-y-6 font-sans text-xs">
            <div className="flex items-center space-x-2 text-xs font-mono text-emerald-700 uppercase font-semibold">
              <BarChart2 size={13} />
              <span>Enterprise Value Calculator</span>
            </div>

            {activeSegment === 'fleet' && (
              <div className="space-y-4">
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  Enter your heavy commercial EV fleet size to calculate projected annual savings gained via electrochemical cell health balancing and smart grid pricing shunts.
                </p>

                {/* Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-zinc-500">
                    <span>Electric Hauling Trucks</span>
                    <span className="text-zinc-900 font-bold font-mono">{fleetSize} Trucks</span>
                  </div>
                  <input 
                    type="range"
                    min="5"
                    max="500"
                    step="5"
                    value={fleetSize}
                    onChange={(e) => setFleetSize(Number(e.target.value))}
                    className="w-full accent-emerald-600 bg-zinc-200 rounded-full h-1 cursor-pointer"
                    id="slider-savings-fleet"
                  />
                </div>

                <div className="p-4 bg-white rounded-lg border border-zinc-200 space-y-2">
                  <div className="flex justify-between text-xs border-b border-zinc-150 pb-1.5">
                    <span className="text-zinc-500">Projected Cell Swaps Avoided</span>
                    <span className="text-emerald-700 font-mono font-medium">+{Math.round(fleetSize * 0.45)} swapping events</span>
                  </div>
                  <div className="flex justify-between text-xs pt-1.5">
                    <span className="text-zinc-500 font-sans">Est. Year Charge Gains</span>
                    <span className="text-emerald-700 font-mono font-bold">+${(fleetSize * 3420).toLocaleString()} / yr</span>
                  </div>
                </div>
              </div>
            )}

            {activeSegment === 'oem' && (
              <div className="space-y-4 text-xs">
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  Calculate target engineering times saved by mapping the drop-in AxiSense Telemetry SDK onto your factory manufacturing pipeline instead of building custom server infrastructure.
                </p>

                {/* Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-zinc-500">
                    <span>Planned Production / Year</span>
                    <span className="text-zinc-900 font-bold font-mono">{oemProduction.toLocaleString()} Units</span>
                  </div>
                  <input 
                    type="range"
                    min="1000"
                    max="100000"
                    step="5000"
                    value={oemProduction}
                    onChange={(e) => setOemProduction(Number(e.target.value))}
                    className="w-full accent-emerald-600 bg-zinc-200 rounded-full h-1 cursor-pointer"
                    id="slider-savings-oem"
                  />
                </div>

                <div className="p-4 bg-white rounded-lg border border-zinc-200 space-y-2">
                  <div className="flex justify-between text-xs border-b border-zinc-150 pb-1.5">
                    <span className="text-zinc-500">Est. Dev Engineering Saved</span>
                    <span className="text-emerald-700 font-mono font-bold">~{Math.round(oemProduction * 1.4).toLocaleString()} engineering hours</span>
                  </div>
                  <div className="flex justify-between text-xs pt-1.5">
                    <span className="text-zinc-500 font-sans">OEM Infrastructure Cost Saved</span>
                    <span className="text-emerald-700 font-mono font-bold">+${(oemProduction * 12).toLocaleString()} / yr</span>
                  </div>
                </div>
              </div>
            )}

            {activeSegment === 'facility' && (
              <div className="space-y-4">
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  Predict monthly savings achieved by using local battery integration to actively shave high-demand tariffs and store rooftop solar capture.
                </p>

                {/* Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-zinc-500">
                    <span>Peak Facility Peak Load</span>
                    <span className="text-zinc-900 font-bold font-mono">{facilityLoad} kW</span>
                  </div>
                  <input 
                    type="range"
                    min="100"
                    max="5000"
                    step="100"
                    value={facilityLoad}
                    onChange={(e) => setFacilityLoad(Number(e.target.value))}
                    className="w-full accent-emerald-600 bg-zinc-200 rounded-full h-1 cursor-pointer"
                    id="slider-savings-facility"
                  />
                </div>

                <div className="p-4 bg-white rounded-lg border border-zinc-200 space-y-2">
                  <div className="flex justify-between text-xs border-b border-zinc-150 pb-1.5">
                    <span className="text-zinc-500">Peak Demand Load Shaved</span>
                    <span className="text-emerald-700 font-mono font-medium font-bold">~{Math.round(facilityLoad * 0.35)} kW saved</span>
                  </div>
                  <div className="flex justify-between text-xs pt-1.5">
                    <span className="text-zinc-500">Est. Energy Tariff Offset</span>
                    <span className="text-emerald-700 font-mono font-bold">+${(facilityLoad * 72).toLocaleString()} / yr</span>
                  </div>
                </div>
              </div>
            )}

            {activeSegment === 'grid' && (
              <div className="space-y-4">
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  Predict target load offset capacity when syncing distributed urban charging station draws directly back into AxiSense’s bi-directional V2G scheduling engine.
                </p>

                {/* Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-zinc-500">
                    <span>Peak Regional Grid Capacity</span>
                    <span className="text-zinc-900 font-bold font-mono">{gridCapacity} MW</span>
                  </div>
                  <input 
                    type="range"
                    min="50"
                    max="1000"
                    step="50"
                    value={gridCapacity}
                    onChange={(e) => setGridCapacity(Number(e.target.value))}
                    className="w-full accent-emerald-600 bg-zinc-200 rounded-full h-1 cursor-pointer"
                    id="slider-savings-grid"
                  />
                </div>

                <div className="p-4 bg-white rounded-lg border border-zinc-200 space-y-2">
                  <div className="flex justify-between text-xs border-b border-zinc-150 pb-1.5 font-sans">
                    <span className="text-zinc-500">Demand Surges Slashed</span>
                    <span className="text-emerald-700 font-mono font-medium font-bold">-{Math.round(gridCapacity * 0.18)} MW (At Peak)</span>
                  </div>
                  <div className="flex justify-between text-xs pt-1.5 font-sans">
                    <span className="text-zinc-500">Active Storage Mitigation Worth</span>
                    <span className="text-emerald-700 font-mono font-bold">+${(gridCapacity * 12500).toLocaleString()} / yr</span>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

    </div>
  );
}
