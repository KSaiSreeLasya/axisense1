/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import InnovationLab from './pages/InnovationLab';
import UseCases from './pages/UseCases';
import About from './pages/About';
import DeveloperApi from './pages/DeveloperApi';
import Contact from './pages/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');

  // Smooth scroll up on active route swap to keep optimal UX
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentPage]);

  const renderActivePage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'solutions':
        return <Solutions />;
      case 'innovation':
        return <InnovationLab />;
      case 'use-cases':
        return <UseCases />;
      case 'about':
        return <About />;
      case 'api':
        return <DeveloperApi />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 flex flex-col font-sans relative antialiased selection:bg-emerald-600 selection:text-white">
      
      {/* Cyber Grid Background Overlays */}
      <div className="absolute inset-0 cyber-grid opacity-50 pointer-events-none z-0" />
      
      {/* Ambient gradient top flash glowing spotlight */}
      <div className="absolute top-0 inset-x-0 h-[400px] bg-emerald-500/[0.015] pointer-events-none z-0 border-b border-zinc-100" />

      {/* Global Navigation Header */}
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Primary Main Render Space */}
      <main className="flex-grow z-10 pt-16 max-w-7xl mx-auto w-full">
        {renderActivePage()}
      </main>

      {/* Global Bottom Sitemap Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
