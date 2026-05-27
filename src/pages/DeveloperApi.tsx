import React, { useState, useEffect } from 'react';
import { Terminal, Copy, Check, Code, Globe, Shield, RefreshCw } from 'lucide-react';
import { APIShowcaseEndpoint } from '../types';

export default function DeveloperApi() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeCodeLang, setActiveCodeLang] = useState<'curl' | 'js' | 'python'>('curl');
  const [simSeconds, setSimSeconds] = useState<number>(0);

  // Live timestamp simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setSimSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const endpoints: APIShowcaseEndpoint[] = [
    {
      method: 'GET',
      path: '/v1/telemetry/pack/AXI-EV-094',
      description: 'Fetch high-fidelity electrochemical characteristics & single-cell voltage matrices from a designated vehicle terminal.',
      responseBody: JSON.stringify({
        status: "nominal",
        vehicle_id: "AXI-EV-094",
        pack_voltage_v: 398.62,
        pack_current_a: 124.5,
        average_cell_temp_c: 32.1,
        imbalance_v: 0.012,
        state_of_charge_pct: 68.42,
        state_of_health_pct: 96.8,
        cells: [
          { cell_id: 1, voltage_v: 3.32, temperature_c: 31.4 },
          { cell_id: 2, voltage_v: 3.31, temperature_c: 31.8 },
          { cell_id: 6, voltage_v: 3.30, temperature_c: 32.4 }
        ],
        timestamp: new Date().toISOString()
      }, null, 2)
    },
    {
      method: 'POST',
      path: '/v1/dispatch/v2g/stabilize',
      description: 'Request bi-directional discharge injection from connected fleet clusters to resolve microgrid frequency drop alerts.',
      requestHeaders: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ax_live_sec_token82'
      },
      requestBody: JSON.stringify({
        grid_demand_mw: 4.2,
        duration_minutes: 30,
        fleet_id: "HEAVY-MD-09",
        safe_soc_limit_pct: 40.0
      }, null, 2),
      responseBody: JSON.stringify({
        status: "dispatched",
        dispatched_terminals_count: 145,
        estimated_load_compensated_mw: 4.12,
        duration_allocated_mins: 30,
        energy_rate_reward_rate_usd: 85.00,
        transaction_hash: "0x892af8cefd78fe1"
      }, null, 2)
    }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const getCodeSnippet = () => {
    if (activeCodeLang === 'curl') {
      return `curl -X GET "https://api.axisense.io/v1/telemetry/pack/AXI-EV-094" \\
  -H "Authorization: Bearer ax_live_sec_token82" \\
  -H "Content-Type: application/json"`;
    }
    if (activeCodeLang === 'js') {
      return `// Fetch live BMS cell telemetry from AxiSense Edge Gateway
const fetchBmsTelemetry = async () => {
  const response = await fetch('https://api.axisense.io/v1/telemetry/pack/AXI-EV-094', {
    headers: {
      'Authorization': 'Bearer ax_live_sec_token82',
      'Content-Type': 'application/json'
    }
  });
  const data = await response.json();
  console.log(\`Pack Voltage: \${data.pack_voltage_v} V\`);
};`;
    }
    return `# Sync vehicle battery degradation metrics from Python
import requests

url = "https://api.axisense.io/v1/telemetry/pack/AXI-EV-094"
headers = {
    "Authorization": "Bearer ax_live_sec_token82",
    "Content-Type": "application/json"
}

resp = requests.get(url, headers=headers)
telemetry = resp.json()
print(f"Vehicle SOH: {telemetry['state_of_health_pct']}%")`;
  };

  return (
    <div className="space-y-16 pt-16 relative pb-16">
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-emerald-500/[0.02] rounded-full blur-3xl pointer-events-none" />

      {/* API Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-[10px] text-emerald-700 font-mono uppercase tracking-widest inline-block bg-emerald-50 px-2.5 py-1 border border-emerald-100 rounded font-medium">
          Developer API Standard
        </span>
        <h1 className="font-display font-medium text-3xl sm:text-4xl text-zinc-900 tracking-tight max-w-2xl mx-auto">
          Developer API & Telemetry Webhooks
        </h1>
        <p className="font-sans text-zinc-500 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Query edge battery state-of-health, poll active cells, or dispatch bi-directional V2G charge events programmatically using REST and WebSocket channels.
        </p>
      </section>

      {/* Code Snippets & Language Selector */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-10 items-stretch font-sans">
        
        {/* Left column: SDK guide */}
        <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[10px] text-emerald-700 font-mono tracking-widest block uppercase">AxiSense SDK integration</span>
            <h2 className="font-display font-medium text-xl sm:text-2xl text-zinc-900 leading-snug">Stream sensor characteristics with minimal code overhead.</h2>
            <p className="text-xs text-zinc-655 leading-relaxed">
              Our pre-compiled IoT bindings connect smoothly with native systems in autonomous vehicles (C++ and Rust) and backend cloud telemetry hubs (Python, NodeJS, and Go). Set up standard polling intervals or subscribe to secure gRPC streams to monitor cell balances instantly.
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-zinc-200">
            {/* Lang switcher */}
            <div className="flex bg-zinc-100 p-1 rounded-lg border border-zinc-200 w-full gap-1 shadow-xs">
              {(['curl', 'js', 'python'] as const).map(lang => (
                <button
                  key={lang}
                  onClick={() => setActiveCodeLang(lang)}
                  className={`flex-1 py-1.5 rounded text-[10px] font-mono capitalize transition cursor-pointer ${
                    activeCodeLang === lang 
                      ? 'bg-white text-emerald-750 border border-zinc-250/50 shadow-xs font-bold' 
                      : 'text-zinc-500 hover:text-zinc-850'
                  }`}
                  id={`btn-code-lang-${lang}`}
                >
                  {lang === 'js' ? 'JavaScript' : lang}
                </button>
              ))}
            </div>

            {/* Code snippets box */}
            <div className="relative bg-zinc-950 p-4 rounded-xl border border-zinc-900 font-mono text-[10.5px] text-zinc-300">
              <button
                onClick={() => handleCopy(getCodeSnippet(), 'snippet')}
                className="absolute top-3 right-3 p-1.5 text-zinc-500 hover:text-white rounded hover:bg-zinc-900 transition cursor-pointer"
                title="Copy Code Snippet"
                id="btn-copy-snippet"
              >
                {copiedId === 'snippet' ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              </button>
              <pre className="overflow-x-auto whitespace-pre leading-relaxed">{getCodeSnippet()}</pre>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Endpoint playground list */}
        <div className="lg:col-span-3 space-y-6 bg-white border border-zinc-200 p-6 rounded-2xl flex flex-col justify-between shadow-xs">
          <div className="space-y-4">
            <div className="flex justify-between items-center text-xs">
              <h3 className="font-display font-semibold text-zinc-905 uppercase tracking-wider text-xs">Structured REST Endpoints</h3>
              <span className="text-emerald-700 font-mono text-[10px] flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                API V1 STABLE
              </span>
            </div>

            <div className="space-y-6">
              {endpoints.map((endpoint, index) => (
                <div key={index} className="space-y-3 p-4 bg-zinc-50 rounded-xl border border-zinc-205">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[8px] font-mono font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-150">
                      {endpoint.method}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-zinc-800 tracking-wide">{endpoint.path}</span>
                  </div>

                  <p className="text-[11px] text-zinc-600 leading-relaxed font-sans">{endpoint.description}</p>

                  <div className="mt-2 space-y-2">
                    <div className="flex justify-between items-center text-[10px] text-zinc-400 font-mono">
                      <span>HTTP RESPONSE BODY</span>
                      <button
                        onClick={() => handleCopy(endpoint.responseBody, `res-${index}`)}
                        className="text-[10px] text-zinc-505 hover:text-zinc-850 flex items-center gap-1 transition cursor-pointer font-sans font-bold"
                        id={`btn-copy-res-${index}`}
                      >
                        {copiedId === `res-${index}` ? 'Copied' : 'Copy JSON'}
                      </button>
                    </div>

                    <pre className="p-3 bg-zinc-950 rounded border border-zinc-900 font-mono text-[10px] text-zinc-400 overflow-x-auto max-h-40 leading-relaxed">
                      {endpoint.responseBody}
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>

    </div>
  );
}
