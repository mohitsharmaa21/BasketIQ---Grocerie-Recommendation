import React from 'react';
import { ArrowRight, Loader2, SlidersHorizontal } from 'lucide-react';

interface RecommendationControlsProps {
  topN: number;
  onTopNChange: (n: number) => void;
  onGetRecommendations: () => void;
  isLoading: boolean;
  itemCount: number;
}

export const RecommendationControls: React.FC<RecommendationControlsProps> = ({
  topN,
  onTopNChange,
  onGetRecommendations,
  isLoading,
  itemCount,
}) => {
  const topNOptions = [5, 8, 10];

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-2xl surface-card border border-zinc-200 dark:border-white/[0.08]">
      <div className="flex items-center gap-3">
        <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 shrink-0">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Top Predictions:</span>
        </span>
        <div className="flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-black/40 border border-zinc-200 dark:border-white/[0.06]">
          {topNOptions.map(n => (
            <button
              key={n}
              onClick={() => onTopNChange(n)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                topN === n
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800/60'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onGetRecommendations}
        disabled={itemCount === 0 || isLoading}
        className={`group px-7 py-3.5 rounded-xl font-extrabold text-sm tracking-tight transition-all duration-200 flex items-center justify-center gap-2.5 ${
          itemCount === 0 || isLoading
            ? 'bg-zinc-200 text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500 cursor-not-allowed opacity-60'
            : 'bg-emerald-600 hover:bg-emerald-700 dark:bg-[#d4ff00] dark:hover:bg-[#b8de00] text-white dark:text-zinc-950 shadow-xl shadow-emerald-500/20 dark:shadow-[#d4ff00]/15 active:scale-[0.98]'
        }`}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-white dark:text-zinc-950" />
            <span>Finding relevant associations...</span>
          </>
        ) : (
          <>
            <span>Get Recommendations</span>
            <span className="text-xs opacity-75 font-mono">({itemCount} in basket)</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </>
        )}
      </button>
    </div>
  );
};
