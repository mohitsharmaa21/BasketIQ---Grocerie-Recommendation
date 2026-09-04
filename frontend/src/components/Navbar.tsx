import React, { useState, useEffect } from 'react';
import { ShoppingBag, ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react';
import { HealthResponse } from '../types';

interface NavbarProps {
  health: HealthResponse | null;
  onTryRecommender: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  health,
  onTryRecommender,
  isDarkMode,
  onToggleTheme,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isOnline = health?.status === 'ok';
  const isDatabricks = health?.databricks_configured;

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-3 sm:p-4 transition-all duration-300 pointer-events-none">
      <div
        className={`pointer-events-auto w-full max-w-6xl transition-all duration-300 rounded-2xl px-4 sm:px-6 flex items-center justify-between ${
          scrolled
            ? 'h-14 bg-white/90 dark:bg-[#08080a]/90 backdrop-blur-2xl border border-zinc-200 dark:border-white/[0.12] shadow-xl dark:shadow-2xl dark:shadow-black/60'
            : 'h-16 bg-white/75 dark:bg-[#101014]/60 backdrop-blur-xl border border-zinc-200/80 dark:border-white/[0.06] shadow-sm dark:shadow-none'
        }`}
      >
        {/* Brand */}
        <div
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-500 dark:bg-[#d4ff00] flex items-center justify-center text-white dark:text-zinc-950 font-bold transition-transform duration-300 group-hover:scale-105 shadow-md shadow-emerald-500/20 dark:shadow-[#d4ff00]/20">
            <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight text-zinc-900 dark:text-white font-sans">
                Basket<span className="text-emerald-600 dark:text-[#d4ff00]">IQ</span>
              </span>
              <span className="text-[9px] uppercase font-mono font-semibold tracking-wider px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400">
                FP-Growth
              </span>
            </div>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-medium tracking-wide text-zinc-600 dark:text-zinc-400">
          <button
            onClick={() => scrollTo('hero')}
            className="hover:text-zinc-950 dark:hover:text-white transition-colors relative py-1"
          >
            Overview
          </button>
          <button
            onClick={() => scrollTo('recommender')}
            className="hover:text-zinc-950 dark:hover:text-white transition-colors py-1 text-zinc-900 dark:text-zinc-300 font-semibold flex items-center gap-1"
          >
            <span>Recommender</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-[#d4ff00]"></span>
          </button>
          <button
            onClick={() => scrollTo('how-it-works')}
            className="hover:text-zinc-950 dark:hover:text-white transition-colors py-1"
          >
            Pipeline
          </button>
          <button
            onClick={() => scrollTo('insights')}
            className="hover:text-zinc-950 dark:hover:text-white transition-colors py-1"
          >
            Telemetry
          </button>
          <button
            onClick={() => scrollTo('benchmarks')}
            className="hover:text-zinc-950 dark:hover:text-white transition-colors py-1"
          >
            Benchmarks
          </button>
          <button
            onClick={() => scrollTo('architecture')}
            className="hover:text-zinc-950 dark:hover:text-white transition-colors py-1"
          >
            MLOps
          </button>
        </nav>

        {/* Status, Theme Switcher & Primary Action */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900/80 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-white/[0.08] transition-all duration-200"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4 text-[#d4ff00]" />
            ) : (
              <Moon className="w-4 h-4 text-zinc-700" />
            )}
          </button>

          {/* Engine Status Pill */}
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900/90 border border-zinc-200 dark:border-white/[0.08] text-[11px] font-mono">
            {isOnline ? (
              <>
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-[#d4ff00] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500 dark:bg-[#d4ff00]"></span>
                </span>
                <span className="text-zinc-700 dark:text-zinc-300">
                  {isDatabricks ? 'Serving Endpoint' : 'Rule Engine Online'}
                </span>
              </>
            ) : (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                <span className="text-zinc-500">Connecting</span>
              </>
            )}
          </div>

          {/* Primary CTA */}
          <button
            onClick={onTryRecommender}
            className="group relative px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-[#d4ff00] dark:hover:bg-[#b8de00] text-white dark:text-zinc-950 font-bold text-xs tracking-tight transition-all duration-200 flex items-center gap-1.5 shadow-md shadow-emerald-500/20 dark:shadow-[#d4ff00]/15 active:scale-[0.97]"
          >
            <span>Launch Recommender</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors border border-zinc-200 dark:border-white/[0.06]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden absolute top-20 left-4 right-4 p-5 rounded-2xl bg-white/95 dark:bg-[#0e0e12]/98 border border-zinc-200 dark:border-white/[0.12] backdrop-blur-2xl shadow-2xl flex flex-col gap-3 animate-fadeIn">
          <div className="flex flex-col gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 pb-3 border-b border-zinc-200 dark:border-white/[0.08]">
            <button onClick={() => scrollTo('hero')} className="text-left py-1.5 hover:text-emerald-600 dark:hover:text-[#d4ff00]">Overview</button>
            <button onClick={() => scrollTo('recommender')} className="text-left py-1.5 text-zinc-900 dark:text-white font-bold flex items-center justify-between">
              <span>Recommender</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 dark:bg-[#d4ff00]/10 text-emerald-600 dark:text-[#d4ff00]">Interactive</span>
            </button>
            <button onClick={() => scrollTo('how-it-works')} className="text-left py-1.5 hover:text-emerald-600 dark:hover:text-[#d4ff00]">Pipeline</button>
            <button onClick={() => scrollTo('insights')} className="text-left py-1.5 hover:text-emerald-600 dark:hover:text-[#d4ff00]">Telemetry</button>
            <button onClick={() => scrollTo('benchmarks')} className="text-left py-1.5 hover:text-emerald-600 dark:hover:text-[#d4ff00]">Benchmarks</button>
            <button onClick={() => scrollTo('architecture')} className="text-left py-1.5 hover:text-emerald-600 dark:hover:text-[#d4ff00]">MLOps</button>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              onClick={onToggleTheme}
              className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-[#d4ff00]" /> : <Moon className="w-4 h-4 text-zinc-700" />}
              <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onTryRecommender();
              }}
              className="px-4 py-2 rounded-xl bg-emerald-600 dark:bg-[#d4ff00] text-white dark:text-zinc-950 font-bold text-xs flex items-center gap-1"
            >
              <span>Try Recommender</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
