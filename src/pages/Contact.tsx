import React, { useState } from 'react';
import { Mail, Shield, Send, CheckCircle, RefreshCw, Cpu, Check } from 'lucide-react';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: 'fleet',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setSubmitting(true);
    // Mimic real network latency
    setTimeout(() => {
      setSubmitting(false);
      setFormSubmitted(true);
    }, 1200);
  };

  return (
    <div className="space-y-16 pt-20 relative animate-fade-in">
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-500/[0.01] rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest inline-block bg-zinc-950 px-2.5 py-1 border border-zinc-900 rounded">
          Secure Tunnel
        </span>
        <h1 className="font-display font-medium text-3xl sm:text-4xl text-white tracking-tight">
          Connect with AxiSense Engineering
        </h1>
        <p className="font-sans text-zinc-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Set up a continuous test-bench deployment or schedule a secure pilot review of our edge telematics hardware and custom BMS integration.
        </p>
      </section>

      {/* Main container split layout */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {formSubmitted ? (
          // Success Feedback
          <div className="bg-zinc-950 border border-zinc-900 p-10 rounded-2xl text-center space-y-6 max-w-2xl mx-auto animate-fade-in">
            <div className="w-14 h-14 bg-[#0a0f1d] border border-zinc-900 rounded-2xl flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle size={32} />
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-semibold text-white text-xl">Engineering Connection Established!</h3>
              <p className="text-xs text-zinc-400 leading-normal">
                Thank you, <span className="text-white font-medium">{formData.name}</span>. A designated AxiSense systems architect has been routed to review your dispatch profile for <span className="text-white font-medium">{formData.company || 'your enterprise'}</span>.
              </p>
            </div>

            {/* Simulated Encrypted connection payload */}
            <div className="p-4 bg-black rounded-xl border border-zinc-900 font-mono text-[10px] text-zinc-500 text-left space-y-1.5 max-w-sm mx-auto leading-relaxed">
              <p className="text-emerald-400 font-semibold">// Cryptographic Sync Status</p>
              <p>CHANNEL: [AxiSecureContact-v1]</p>
              <p>TOKEN ID: [ax_demo_req_{Math.random().toString(36).substring(7)}]</p>
              <p>PAYLOAD SYNCED: SHA-256 Verified</p>
              <p className="text-zinc-400">&gt; Encrypted dispatch email routed to core-engineer@axisense.io</p>
            </div>

            <button
              onClick={() => {
                setFormSubmitted(false);
                setFormData({ name: '', email: '', company: '', role: 'fleet', message: '' });
              }}
              className="text-xs text-zinc-400 hover:text-white underline font-mono cursor-pointer"
              id="btn-submission-reset"
            >
              Submit another request
            </button>
          </div>
        ) : (
          // Main Form and Details Block
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch bg-zinc-950 border border-zinc-900 rounded-2xl p-6 sm:p-10">
            
            {/* Left form inputs column */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-zinc-500 uppercase block">Full Name *</label>
                  <input 
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Marcus Aurelius"
                    className="w-full bg-black border border-zinc-900 focus:border-zinc-800 rounded px-3 py-2 text-xs text-white outline-none font-sans"
                    id="contact-input-name"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-zinc-500 uppercase block">Corporate Email *</label>
                  <input 
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="e.g. marcus@fleet.operator"
                    className="w-full bg-black border border-zinc-900 focus:border-zinc-800 rounded px-3 py-2 text-xs text-white outline-none font-sans"
                    id="contact-input-email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-zinc-500 uppercase block">Company / Enterprise Name</label>
                  <input 
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    placeholder="e.g. AxiMotive"
                    className="w-full bg-black border border-zinc-900 focus:border-zinc-800 rounded px-3 py-2 text-xs text-white outline-none font-sans"
                    id="contact-input-company"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-zinc-500 uppercase block">Enterprise Segment</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    className="w-full bg-black border border-zinc-900 focus:border-zinc-800 rounded px-3 py-2 text-xs text-zinc-300 outline-none font-sans"
                    id="contact-select-role"
                  >
                    <option value="fleet">EV Fleet Operations</option>
                    <option value="oem">Automotive OEM Builders</option>
                    <option value="grid">Renewable Utility / Grid</option>
                    <option value="capital">VC / Investment Partners</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-500 uppercase block">Describe Your Architectural Requirements</label>
                <textarea 
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell us about your fleet vehicle parameters, cell chemistry modules (NMC, LFP, etc.), or microgrid loads integration expectations..."
                  className="w-full bg-black border border-zinc-900 focus:border-zinc-800 rounded px-3 py-2.5 text-xs text-white outline-none font-sans leading-relaxed resize-none"
                  id="contact-input-message"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-lg text-xs font-semibold tracking-wide bg-zinc-900 hover:bg-zinc-850 text-white border border-zinc-850 hover:border-zinc-700 transition duration-200 flex items-center justify-center gap-2 group font-display cursor-pointer"
                id="contact-submit-btn"
              >
                {submitting ? (
                  <>
                    <RefreshCw size={14} className="animate-spin text-emerald-400" />
                    Syncing cryptographic payload...
                  </>
                ) : (
                  <>
                    Connect with AxiSense Engineering
                    <Send size={11} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-emerald-400" />
                  </>
                )}
              </button>
            </form>

            {/* Right details column */}
            <div className="bg-black/40 border border-zinc-900 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="text-[10px] text-emerald-400 font-mono block uppercase tracking-widest">AxiSense Command Node</span>
                <h3 className="font-display font-medium text-lg text-white">Direct Engineering Contact</h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  Whether establishing bi-directional V2G grids or retrofitting Class-8 electric semi trucks with active diagnostic modules, AxiSense engineers deploy directly onto test setups on-site.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-zinc-900">
                <div className="flex items-center space-x-3 text-xs">
                  <Mail className="text-emerald-400 shrink-0" size={15} />
                  <span className="text-zinc-350 font-mono">engineering@axisense.io</span>
                </div>
                <div className="flex items-center space-x-3 text-xs">
                  <Shield className="text-emerald-400 shrink-0" size={15} />
                  <span className="text-zinc-400 font-sans">SOC2 Type II // ISO 27001 Certified</span>
                </div>
              </div>

              <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-900 text-[10px] text-zinc-500 flex items-center space-x-2 leading-relaxed">
                <Cpu size={15} className="text-emerald-400 shrink-0" />
                <span>All communication payloads are cryptographically signed at the local gateway to avoid active physical and cloud-man-in-the-middle vector intercepts.</span>
              </div>
            </div>

          </div>
        )}

      </section>

    </div>
  );
}
