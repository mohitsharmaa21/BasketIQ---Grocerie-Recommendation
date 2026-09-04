import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface FinalCTAProps {
  onLaunchRecommender: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onLaunchRecommender }) => {
  return (
    <section className="py-24 md:py-36 relative border-t border-zinc-200/80 dark:border-white/[0.06] overflow-hidden bg-white dark:bg-[#09090c]">
      <div className="absolute inset-0 bg-radial-gradient from-emerald-500/10 dark:from-[#d4ff00]/10 via-transparent to-transparent pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-[#d4ff00]/10 border border-emerald-200 dark:border-[#d4ff00]/25 text-emerald-700 dark:text-[#d4ff00] text-[11px] font-mono uppercase tracking-widest font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Intelligent Grocery Commerce</span>
        </div>

        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-zinc-950 dark:text-white font-sans leading-[0.95]">
          Ready to build a{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 via-emerald-700 to-emerald-600 dark:from-white dark:via-zinc-200 dark:to-[#d4ff00]">
            smarter basket?
          </span>
        </h2>

        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto font-normal leading-relaxed">
          Test real FP-Growth association rules against your custom grocery selections in sub-millisecond real time.
        </p>

        <div className="pt-4">
          <button
            onClick={onLaunchRecommender}
            className="group px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 dark:bg-[#d4ff00] dark:hover:bg-[#b5db00] text-white dark:text-zinc-950 font-black text-base tracking-tight transition-all duration-200 shadow-2xl shadow-emerald-500/20 dark:shadow-[#d4ff00]/20 hover:shadow-emerald-500/30 dark:hover:shadow-[#d4ff00]/30 inline-flex items-center gap-3 active:scale-[0.98]"
          >
            <span>Launch the Recommender</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};
