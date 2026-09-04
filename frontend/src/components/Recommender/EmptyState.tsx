import React from 'react';
import { SearchX, ArrowRight, Lightbulb } from 'lucide-react';

interface EmptyStateProps {
  onAddRecommendedPreset: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onAddRecommendedPreset }) => {
  return (
    <div className="py-16 px-6 sm:px-10 rounded-3xl surface-card text-center max-w-xl mx-auto my-8 space-y-5 border border-zinc-200 dark:border-white/[0.08]">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.1] flex items-center justify-center text-zinc-500 dark:text-zinc-400">
        <SearchX className="w-6 h-6" />
      </div>

      <div className="space-y-2">
        <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-600 dark:text-[#d4ff00] font-bold">
          Zero False Positive Guarantee
        </div>
        <h4 className="text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
          No strong association found.
        </h4>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
          The items currently in your basket did not meet the strict statistical gates (minimum 30.0% confidence &amp; 2.00x lift) in our deployed 261 FP-Growth rules.
        </p>
      </div>

      <div className="p-4 rounded-xl bg-zinc-50 dark:bg-black/40 border border-zinc-200/80 dark:border-white/[0.06] text-xs text-zinc-700 dark:text-zinc-300 text-left space-y-1.5 max-w-md mx-auto">
        <div className="flex items-center gap-1.5 font-bold text-emerald-600 dark:text-[#d4ff00] font-mono">
          <Lightbulb className="w-3.5 h-3.5" />
          <span>Recommended next step:</span>
        </div>
        <p className="text-zinc-600 dark:text-zinc-400 text-[11px] leading-relaxed">
          Add high-frequency anchor staples such as <strong className="text-zinc-950 dark:text-white">whole milk</strong>, <strong className="text-zinc-950 dark:text-white">yogurt</strong>, or <strong className="text-zinc-950 dark:text-white">root vegetables</strong> to trigger high-lift association paths.
        </p>
      </div>

      <button
        onClick={onAddRecommendedPreset}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 hover:bg-emerald-600 dark:bg-white/10 dark:hover:bg-[#d4ff00] text-white dark:text-white dark:hover:text-zinc-950 text-xs font-bold transition-all border border-transparent dark:border-white/[0.08] active:scale-98 shadow-md shadow-black/10 dark:shadow-none"
      >
        <span>Test with Whole Milk + Yogurt</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
