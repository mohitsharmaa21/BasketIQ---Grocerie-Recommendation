import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PremiumButton } from './ui/PremiumButton';

interface FinalCTAProps {
  onLaunchRecommender: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onLaunchRecommender }) => {
  return (
    <section className="py-12 md:py-16 relative border-t border-zinc-200/80 dark:border-white/[0.06] overflow-hidden bg-white dark:bg-[#09090c]">
      <div className="absolute inset-0 bg-radial-gradient from-emerald-500/10 dark:from-[#d4ff00]/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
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

        <div className="pt-2">
          <PremiumButton
            variant="primary"
            size="lg"
            onClick={onLaunchRecommender}
            icon={<ArrowRight className="w-5 h-5" />}
          >
            <span>Launch the Recommender</span>
          </PremiumButton>
        </div>
      </div>
    </section>
  );
};
