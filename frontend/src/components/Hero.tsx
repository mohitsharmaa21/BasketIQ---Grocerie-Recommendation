import React from 'react';
import { ArrowRight, Network } from 'lucide-react';
import { NeuralNetworkHero } from './NeuralNetworkHero';

interface HeroProps {
  onBuildBasket: () => void;
  onExploreModel: () => void;
  isDarkMode: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onBuildBasket, onExploreModel, isDarkMode }) => {
  return (
    <section id="hero" className="relative pt-24 pb-12 md:pt-28 md:pb-16 overflow-hidden">
      {/* Background Ambient Spotlights */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-b from-emerald-500/10 dark:from-[#d4ff00]/8 to-transparent rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute top-1/4 right-0 w-[450px] h-[350px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Block */}
        <div className="text-center max-w-4xl mx-auto space-y-4 mb-8 sm:mb-12">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 text-[11px] font-mono tracking-widest uppercase shadow-sm dark:shadow-none">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-[#d4ff00]"></span>
            <span>FP-Growth Grocery Intelligence</span>
            <span className="text-zinc-400 dark:text-zinc-600">//</span>
            <span className="text-zinc-500 dark:text-zinc-400">Production Model</span>
          </div>

          {/* Massive Display Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-zinc-950 dark:text-white leading-[0.98] font-sans">
            Smarter Baskets.{' '}
            <span className="block mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 via-emerald-700 to-emerald-600 dark:from-white dark:via-zinc-200 dark:to-[#d4ff00]">
              Better Recommendations.
            </span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed pt-2">
            Discover hidden relationships between grocery products using real transaction patterns and FP-Growth association rules.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
            <button
              onClick={onBuildBasket}
              className="group w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-[#d4ff00] dark:hover:bg-[#b5db00] text-white dark:text-zinc-950 font-bold text-sm tracking-tight transition-all duration-200 shadow-xl shadow-emerald-500/20 dark:shadow-[#d4ff00]/15 hover:shadow-emerald-500/30 dark:hover:shadow-[#d4ff00]/25 flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              <span>Build My Basket</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              onClick={onExploreModel}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white dark:bg-zinc-900/80 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white font-medium text-sm border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.16] shadow-sm dark:shadow-none transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              <Network className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
              <span>Explore the Model</span>
            </button>
          </div>
        </div>

        {/* Hero Interactive Neural Subgraph System */}
        <div className="mb-8 sm:mb-10">
          <NeuralNetworkHero isDarkMode={isDarkMode} />
        </div>

        {/* Project Facts Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto pt-4 border-t border-zinc-200/80 dark:border-white/[0.06]">
          <div className="p-4 rounded-xl surface-card text-center">
            <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 mb-1">Scale</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white tracking-tight font-tabular">9,835</div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">Transactions</div>
          </div>

          <div className="p-4 rounded-xl surface-card text-center">
            <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 mb-1">Vocabulary</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white tracking-tight font-tabular">169</div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">Products</div>
          </div>

          <div className="p-4 rounded-xl surface-card text-center">
            <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 mb-1">Intelligence</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-[#d4ff00] tracking-tight font-tabular">261</div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">Rules</div>
          </div>

          <div className="p-4 rounded-xl surface-card text-center">
            <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 mb-1">Engine</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white tracking-tight">FP-Growth</div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">Pattern Trees</div>
          </div>
        </div>
      </div>
    </section>
  );
};
