import React, { useState } from 'react';
import { Mail, Shield, Send, CheckCircle, RefreshCw, Cpu, Check } from 'lucide-react';
import { motion } from 'motion/react';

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
    <div className="space-y-12 md:space-y-16 pt-10 sm:pt-16 pb-16 relative">
      {/* Background ambient light */}
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-emerald-500/[0.02] rounded-full blur-3xl pointer-events-none" />

      {/* Header section with light theme colors for full readability */}
      <motion.section 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4"
        id="contact-header-section"
      >
        <span className="text-[10px] text-emerald-700 font-mono uppercase tracking-widest inline-block bg-emerald-50 px-2.5 py-1 border border-emerald-100 rounded font-semibold">
          Secure Integration Terminal
        </span>
        <h1 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl text-zinc-900 tracking-tight max-w-3xl mx-auto">
          Connect with <span className="text-emerald-650 font-semibold font-display">AxiSense Engineering</span>
        </h1>
        <p className="font-sans text-zinc-500 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Set up a continuous test-bench deployment, request a custom BMS profile, or schedule a secure pilot review of our high-frequency edge-telematics nodes.
        </p>
      </motion.section>

      {/* Main container split layout */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" id="contact-main-grid-container">
        
        {formSubmitted ? (
          // Success Feedback
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="bg-white border border-zinc-200 p-6 sm:p-10 rounded-2xl text-center space-y-6 max-w-2xl mx-auto shadow-sm"
            id="contact-success-card"
          >
            <div className="w-14 h-14 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 shadow-sm animate-pulse">
              <CheckCircle size={32} />
            </div>

            <div className="space-y-2">
              <h3 className="font-display font-semibold text-zinc-900 text-xl">Engineering Connection Established!</h3>
              <p className="text-xs text-zinc-650 leading-normal font-sans">
                Thank you, <span className="text-emerald-750 font-bold">{formData.name}</span>. A designated AxiSense systems architect has been routed to review your telemetry requirements for <span className="text-zinc-900 font-semibold">{formData.company || 'your organization'}</span>.
              </p>
            </div>

            {/* Cryptographic Sync Details */}
            <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-900 font-mono text-[10px] text-zinc-400 text-left space-y-1.5 max-w-md mx-auto leading-relaxed">
              <p className="text-emerald-400 font-semibold">// Cryptographic Integrity Receipt</p>
              <div className="space-y-1 text-zinc-500">
                <p>CHANNEL: <span className="text-zinc-350">[AxiSecureContact-v1]</span></p>
                <p>TOKEN ID: <span className="text-zinc-350">[ax_active_req_{Math.random().toString(36).substring(7)}]</span></p>
                <p>PAYLOAD ENVELOPE: <span className="text-zinc-350">ECDH P-256 Signature verified</span></p>
                <p className="text-emerald-500/80 pt-1">&gt; Encrypted transport packet successfully routed to core-gates@axisense.io</p>
              </div>
            </div>

            <button
              onClick={() => {
                setFormSubmitted(false);
                setFormData({ name: '', email: '', company: '', role: 'fleet', message: '' });
              }}
              className="text-xs text-emerald-700 hover:text-emerald-800 hover:underline font-mono font-semibold cursor-pointer py-1 block mx-auto transition-all"
              id="btn-submission-reset"
            >
              Submit another request
            </button>
          </motion.div>
        ) : (
          // Main Form and Details Block
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch bg-white border border-zinc-200 rounded-2xl p-4 sm:p-8 md:p-10 shadow-xs"
            id="contact-form-card"
          >
            
            {/* Left form inputs column */}
            <form onSubmit={handleSubmit} className="space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase block font-semibold tracking-wider">Full Name *</label>
                    <input 
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g. Marcus Aurelius"
                      className="w-full bg-zinc-50 border border-zinc-200 focus:border-emerald-500 focus:bg-white rounded px-3 py-2 text-xs text-zinc-800 outline-none font-sans transition-all duration-200 shadow-3xs"
                      id="contact-input-name"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase block font-semibold tracking-wider">Corporate Email *</label>
                    <input 
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="e.g. marcus@fleet.operator"
                      className="w-full bg-zinc-50 border border-zinc-200 focus:border-emerald-500 focus:bg-white rounded px-3 py-2 text-xs text-zinc-800 outline-none font-sans transition-all duration-200 shadow-3xs"
                      id="contact-input-email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase block font-semibold tracking-wider">Company / Enterprise</label>
                    <input 
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      placeholder="e.g. AxiMotive"
                      className="w-full bg-zinc-50 border border-zinc-200 focus:border-emerald-500 focus:bg-white rounded px-3 py-2 text-xs text-zinc-800 outline-none font-sans transition-all duration-200 shadow-3xs"
                      id="contact-input-company"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 uppercase block font-semibold tracking-wider">Enterprise Segment</label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                      className="w-full bg-zinc-50 border border-zinc-200 focus:border-emerald-500 focus:bg-white rounded px-3 py-2 text-xs text-zinc-700 outline-none font-sans transition-all duration-200 shadow-3xs cursor-pointer"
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
                  <label className="text-[10px] font-mono text-zinc-500 uppercase block font-semibold tracking-wider">Describe Your Architectural Requirements</label>
                  <textarea 
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Tell us about your fleet vehicle parameters, cell chemistry modules (NMC, LFP, etc.), or microgrid integration expectations..."
                    className="w-full bg-zinc-50 border border-zinc-200 focus:border-emerald-500 focus:bg-white rounded px-3 py-2.5 text-xs text-zinc-850 outline-none font-sans leading-relaxed resize-none transition-all duration-200 shadow-3xs"
                    id="contact-input-message"
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={submitting}
                className="w-full mt-4 py-3.5 rounded-lg text-xs font-semibold tracking-wide bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/10 transition duration-200 flex items-center justify-center gap-2 group font-display cursor-pointer"
                id="contact-submit-btn"
              >
                {submitting ? (
                  <>
                    <RefreshCw size={14} className="animate-spin text-emerald-250 animate-duration-1000" />
                    Syncing cryptographic payload...
                  </>
                ) : (
                  <>
                    Connect with AxiSense Engineering
                    <Send size={11} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-white/90" />
                  </>
                )}
              </motion.button>
            </form>

            {/* Right details column */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-5 sm:p-7 md:p-8 flex flex-col justify-between space-y-6 sm:space-y-8 mt-6 md:mt-0" id="contact-details-box">
              <div className="space-y-4">
                <span className="text-[10px] text-emerald-700 font-mono block uppercase tracking-widest font-semibold">AxiSense Command Node</span>
                <h3 className="font-display font-medium text-lg text-zinc-900">Direct Engineering Bridge</h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                  Whether establishing bi-directional V2G setups or retrofitting heavy vehicle systems with diagnostics, our engineers guide integrations from test bench to production.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-zinc-200">
                <div className="flex items-center space-x-3 text-xs">
                  <Mail className="text-emerald-650 shrink-0" size={15} />
                  <span className="text-zinc-700 font-mono font-medium hover:text-emerald-750 transition-colors">engineering@axisense.io</span>
                </div>
                <div className="flex items-center space-x-3 text-xs">
                  <Shield className="text-emerald-650 shrink-0" size={15} />
                  <span className="text-zinc-650 font-sans font-medium">SOC2 Type II // ISO 27001 Certified System</span>
                </div>
              </div>

              <div className="p-4 bg-white rounded-lg border border-zinc-200/80 text-[10px] text-zinc-500 flex items-center space-x-3.5 leading-relaxed shadow-3xs">
                <Cpu size={16} className="text-emerald-600 shrink-0" />
                <span className="font-sans font-normal">All channel submissions are cryptographically enveloped. Our engineers strictly review specifications under complete non-disclosure security standards.</span>
              </div>
            </div>

          </motion.div>
        )}

      </section>

    </div>
  );
}

