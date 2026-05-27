import React, { useState } from 'react';
import { Menu, X, Cpu, ChevronRight, Activity } from 'lucide-react';
import { PageId } from '../types';

interface NavigationProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
}

export default function Navigation({ currentPage, setCurrentPage }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'solutions', label: 'Solutions' },
    { id: 'innovation', label: 'Innovation Lab' },
    { id: 'use-cases', label: 'Use Cases' },
    { id: 'about', label: 'About Us' },
    { id: 'api', label: 'Developer API' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-200/80 bg-white/80 backdrop-blur-md shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div 
            onClick={() => {
              setCurrentPage('home');
              setMobileMenuOpen(false);
            }} 
            className="flex items-center space-x-2.5 cursor-pointer group"
            id="nav-logo"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center group-hover:border-emerald-500/40 transition-colors">
              <Cpu size={15} className="text-emerald-600" />
            </div>
            <span className="font-display font-bold text-zinc-900 text-lg tracking-tight">
              AxiSense<span className="text-emerald-600 font-mono text-base">.io</span>
            </span>
          </div>
 
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map(item => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? 'text-emerald-700 bg-emerald-50/80 border border-emerald-100/85' 
                      : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/50'
                  }`}
                  id={`nav-item-${item.id}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
 
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => setCurrentPage('contact')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide border transition-all duration-200 cursor-pointer ${
                currentPage === 'contact'
                  ? 'bg-emerald-600 text-white border-transparent shadow-sm shadow-emerald-600/15'
                  : 'bg-white text-emerald-700 border-zinc-200 hover:border-emerald-500/40 hover:bg-emerald-50/25'
              }`}
              id="nav-contact-cta"
            >
              Contact Engineering
            </button>
          </div>
 
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-zinc-550 hover:text-zinc-900 hover:bg-zinc-105 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
              id="mobile-menu-toggle"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
 
        </div>
      </div>
 
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 border-b border-zinc-200 shadow-lg animate-fadeIn" id="mobile-menu">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map(item => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium block cursor-pointer ${
                    isActive 
                      ? 'bg-emerald-50/80 text-emerald-700 border-l-2 border-emerald-600 font-semibold' 
                      : 'text-zinc-650 hover:text-zinc-900 hover:bg-zinc-100'
                  }`}
                  id={`mobile-nav-item-${item.id}`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 pb-2 border-t border-zinc-100 mt-4 px-3">
              <button
                onClick={() => {
                  setCurrentPage('contact');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center py-2.5 px-4 rounded-lg text-xs font-semibold tracking-wide bg-emerald-600 text-white font-display transition duration-200 hover:bg-emerald-700 block cursor-pointer"
                id="mobile-nav-contact-cta"
              >
                Contact Engineering
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
