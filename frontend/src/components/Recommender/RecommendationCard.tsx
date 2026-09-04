import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Check } from 'lucide-react';
import { RecommendationItem } from '../../types';

interface RecommendationCardProps {
  recommendation: RecommendationItem;
  onAddToBasket: (item: string) => void;
  isInBasket: boolean;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  recommendation,
  onAddToBasket,
  isInBasket,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="surface-interactive rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between group">
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200/80 dark:border-white/[0.06] mb-5">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <span className="text-emerald-600 dark:text-[#d4ff00] font-black text-sm">#{recommendation.rank.toString().padStart(2, '0')}</span>
            <span className="text-zinc-300 dark:text-zinc-600">/</span>
            <span className="uppercase text-[10px] tracking-wider font-semibold">Predicted Co-Purchase</span>
          </div>

          <button
            onClick={() => onAddToBasket(recommendation.item)}
            disabled={isInBasket}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              isInBasket
                ? 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-400 dark:text-zinc-500 cursor-default'
                : 'bg-zinc-100 hover:bg-emerald-600 hover:text-white dark:bg-white/10 dark:hover:bg-[#d4ff00] text-zinc-800 dark:text-zinc-200 dark:hover:text-zinc-950 border border-zinc-200 dark:border-white/[0.08] active:scale-95'
            }`}
          >
            {isInBasket ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>In Basket</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Add to Basket</span>
              </>
            )}
          </button>
        </div>

        <div className="space-y-1 mb-6">
          <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 dark:text-zinc-400">RECOMMENDED PRODUCT</div>
          <h4 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white capitalize tracking-tighter leading-tight group-hover:text-emerald-600 dark:group-hover:text-[#d4ff00] transition-colors">
            {recommendation.item}
          </h4>
        </div>

        <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-black/40 border border-zinc-200/80 dark:border-white/[0.06] mb-6">
          <div className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 dark:text-zinc-400 mb-2 font-semibold">
            Triggered by your basket:
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {recommendation.triggeredBy.map((trig, idx) => (
              <React.Fragment key={trig}>
                <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] text-zinc-800 dark:text-zinc-200 text-xs font-medium capitalize shadow-sm dark:shadow-none">
                  {trig}
                </span>
                {idx < recommendation.triggeredBy.length - 1 && (
                  <span className="text-zinc-400 dark:text-zinc-600 font-mono text-xs">+</span>
                )}
              </React.Fragment>
            ))}
            <span className="text-emerald-600 dark:text-[#d4ff00] mx-1 font-bold">&rarr;</span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-[#d4ff00]/10 border border-emerald-200 dark:border-[#d4ff00]/30 text-emerald-700 dark:text-[#d4ff00] text-xs font-bold capitalize">
              {recommendation.item}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 py-2">
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-white/[0.06] text-center flex flex-col justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold">Lift</span>
            <div className="text-2xl font-black text-emerald-600 dark:text-[#d4ff00] tracking-tighter my-1 font-tabular">
              {recommendation.lift.toFixed(2)}&times;
            </div>
            <span className="text-[9px] font-mono text-zinc-500 dark:text-zinc-400">Multiplier</span>
          </div>

          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-white/[0.06] text-center flex flex-col justify-between relative">
            <div className="flex items-center justify-center gap-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold">Confidence</span>
            </div>
            <div className="text-xl font-extrabold text-zinc-950 dark:text-white tracking-tight my-1 font-tabular">
              {recommendation.confidence_percentage.toFixed(1)}%
            </div>
            <span className="text-[9px] font-mono text-zinc-500 dark:text-zinc-400">Probability</span>
          </div>

          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-white/[0.06] text-center flex flex-col justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold">Support</span>
            <div className="text-xl font-bold text-zinc-800 dark:text-zinc-200 tracking-tight my-1 font-tabular">
              {recommendation.support_percentage.toFixed(2)}%
            </div>
            <span className="text-[9px] font-mono text-zinc-500 dark:text-zinc-400">Total Baskets</span>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-zinc-200/80 dark:border-white/[0.06]">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors py-1 group/btn font-mono"
        >
          <span className="flex items-center gap-2">
            <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">?</span>
            <span>WHY THIS RECOMMENDATION</span>
          </span>
          <span className="p-1 rounded-md bg-zinc-100 dark:bg-white/[0.04] group-hover/btn:bg-zinc-200 dark:group-hover/btn:bg-white/[0.08] transition-colors">
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </span>
        </button>

        {isExpanded && (
          <div className="mt-3 p-4 rounded-xl bg-zinc-50 dark:bg-black/60 border border-zinc-200 dark:border-white/[0.08] text-xs text-zinc-700 dark:text-zinc-300 space-y-3 font-sans animate-fadeIn">
            <p className="leading-relaxed font-medium text-zinc-900 dark:text-zinc-200">
              {recommendation.explanation}
            </p>

            <div className="pt-3 border-t border-zinc-200/80 dark:border-white/[0.06] space-y-2 text-[11px] text-zinc-600 dark:text-zinc-400 font-mono">
              <div className="flex items-start gap-2">
                <span className="text-emerald-600 dark:text-[#d4ff00] font-bold shrink-0">&bull;</span>
                <span>
                  <strong className="text-zinc-900 dark:text-zinc-200 font-bold">Lift {recommendation.lift.toFixed(2)}x:</strong> Shoppers holding this basket are {recommendation.lift.toFixed(2)} times more likely to add {recommendation.item} compared to average shoppers.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-emerald-600 dark:text-[#d4ff00] font-bold shrink-0">&bull;</span>
                <span>
                  <strong className="text-zinc-900 dark:text-zinc-200 font-bold">Confidence {recommendation.confidence_percentage.toFixed(1)}%:</strong> When {recommendation.triggeredBy.join(' + ')} occurred, the customer co-purchased {recommendation.item} in {recommendation.confidence_percentage.toFixed(1)}% of trips.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-emerald-600 dark:text-[#d4ff00] font-bold shrink-0">&bull;</span>
                <span>
                  <strong className="text-zinc-900 dark:text-zinc-200 font-bold">Support {recommendation.support_percentage.toFixed(2)}%:</strong> Observed in {recommendation.support_percentage.toFixed(2)}% of all 9,835 historical transaction receipts.
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
