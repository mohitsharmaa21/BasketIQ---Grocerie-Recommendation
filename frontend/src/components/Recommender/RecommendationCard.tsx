import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Plus, Check, Sparkles } from 'lucide-react';
import { RecommendationItem } from '../../types';
import { AnimatedMetricValue } from '../ui/AnimatedMetricValue';

interface RecommendationCardProps {
  recommendation: RecommendationItem;
  onAddToBasket: (item: string) => void;
  isInBasket: boolean;
  isExpanded: boolean;
  onToggleExpand: () => void;
  index?: number;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  recommendation,
  onAddToBasket,
  isInBasket,
  isExpanded,
  onToggleExpand,
  index = 0,
}) => {
  // Extract triggered items defensively supporting both camelCase and snake_case
  const triggeredItems: string[] = Array.isArray(recommendation.triggeredBy)
    ? recommendation.triggeredBy
    : Array.isArray((recommendation as any).triggered_by)
    ? (recommendation as any).triggered_by
    : [];

  const liftValue = typeof recommendation.lift === 'number' ? recommendation.lift : 1.0;
  const confValue =
    typeof recommendation.confidence_percentage === 'number'
      ? recommendation.confidence_percentage
      : typeof recommendation.confidence === 'number'
      ? recommendation.confidence * 100
      : 0;
  const suppValue =
    typeof recommendation.support_percentage === 'number'
      ? recommendation.support_percentage
      : typeof recommendation.support === 'number'
      ? recommendation.support * 100
      : 0;

  const explanationText =
    recommendation.explanation && recommendation.explanation.trim().length > 0
      ? recommendation.explanation
      : `Shoppers who had ${
          triggeredItems.length > 0 ? triggeredItems.join(' + ') : 'these items'
        } in their basket were ${liftValue.toFixed(2)}x more likely to also purchase ${
          recommendation.item
        } (Confidence: ${confValue.toFixed(1)}%, Support: ${suppValue.toFixed(2)}%).`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.08, 0.4), ease: 'easeOut' }}
      className="surface-interactive rounded-2xl p-5 sm:p-6 relative overflow-hidden flex flex-col group h-fit transition-all duration-300"
    >
      {/* Top Bar: Rank & Add to Basket CTA */}
      <div className="flex items-center justify-between pb-3.5 border-b border-zinc-200/80 dark:border-white/[0.06] mb-4">
        <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          <span className="text-emerald-600 dark:text-[#d4ff00] font-black text-sm">
            #{recommendation.rank.toString().padStart(2, '0')}
          </span>
          <span className="text-zinc-300 dark:text-zinc-600">/</span>
          <span className="uppercase text-[10px] tracking-wider font-semibold">Predicted Co-Purchase</span>
        </div>

        <button
          onClick={() => onAddToBasket(recommendation.item)}
          disabled={isInBasket}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all select-none ${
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

      {/* Main Recommended Product Title */}
      <div className="space-y-1 mb-5">
        <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-emerald-600 dark:text-[#d4ff00]" />
          <span>RECOMMENDED PRODUCT</span>
        </div>
        <h4 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white capitalize tracking-tighter leading-tight group-hover:text-emerald-600 dark:group-hover:text-[#d4ff00] transition-colors">
          {recommendation.item}
        </h4>
      </div>

      {/* Basket Trigger Flow Indicator */}
      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-black/40 border border-zinc-200/80 dark:border-white/[0.06] mb-5">
        <div className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5 font-semibold">
          Triggered by your basket:
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {triggeredItems.map((trig, idx) => (
            <React.Fragment key={trig}>
              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] text-zinc-800 dark:text-zinc-200 text-xs font-medium capitalize shadow-sm dark:shadow-none">
                {trig}
              </span>
              {idx < triggeredItems.length - 1 && (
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

      {/* Animated Metrics Strip */}
      <div className="grid grid-cols-3 gap-2 py-1 mb-2">
        <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-white/[0.06] text-center flex flex-col justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold">
            Lift
          </span>
          <div className="text-2xl font-black text-emerald-600 dark:text-[#d4ff00] tracking-tighter my-1">
            <AnimatedMetricValue value={liftValue} decimals={2} suffix="×" />
          </div>
          <span className="text-[9px] font-mono text-zinc-500 dark:text-zinc-400">Multiplier</span>
        </div>

        <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-white/[0.06] text-center flex flex-col justify-between relative">
          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold">
            Confidence
          </span>
          <div className="text-xl font-extrabold text-zinc-950 dark:text-white tracking-tight my-1">
            <AnimatedMetricValue value={confValue} decimals={1} suffix="%" />
          </div>
          <span className="text-[9px] font-mono text-zinc-500 dark:text-zinc-400">Probability</span>
        </div>

        <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-white/[0.06] text-center flex flex-col justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold">
            Support
          </span>
          <div className="text-xl font-bold text-zinc-800 dark:text-zinc-200 tracking-tight my-1">
            <AnimatedMetricValue value={suppValue} decimals={2} suffix="%" />
          </div>
          <span className="text-[9px] font-mono text-zinc-500 dark:text-zinc-400">Total Baskets</span>
        </div>
      </div>

      {/* Accordion: Why This Recommendation */}
      <div className="mt-4 pt-3.5 border-t border-zinc-200/80 dark:border-white/[0.06]">
        <button
          onClick={onToggleExpand}
          className="w-full flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors py-1 group/btn font-mono select-none"
        >
          <span className="flex items-center gap-2">
            <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">?</span>
            <span className="font-bold tracking-wider">WHY THIS RECOMMENDATION</span>
          </span>
          <span className="p-1 rounded-md bg-zinc-100 dark:bg-white/[0.04] group-hover/btn:bg-zinc-200 dark:group-hover/btn:bg-white/[0.08] transition-colors">
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </span>
        </button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="mt-3 p-4 rounded-xl bg-zinc-50 dark:bg-black/60 border border-zinc-200 dark:border-white/[0.08] text-xs text-zinc-700 dark:text-zinc-300 space-y-3 font-sans">
                {/* Visual Pipeline flow */}
                <div className="flex items-center gap-2 p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900/90 text-[11px] font-mono text-zinc-600 dark:text-zinc-400">
                  <span className="text-zinc-900 dark:text-white font-bold truncate">
                    {triggeredItems.length > 0 ? triggeredItems.join(' + ') : 'Basket'}
                  </span>
                  <span className="text-emerald-600 dark:text-[#d4ff00]">&rarr;</span>
                  <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">
                    Rule Lift {liftValue.toFixed(2)}x
                  </span>
                  <span className="text-emerald-600 dark:text-[#d4ff00]">&rarr;</span>
                  <span className="text-zinc-900 dark:text-white font-bold capitalize">
                    {recommendation.item}
                  </span>
                </div>

                <p className="leading-relaxed font-medium text-zinc-900 dark:text-zinc-200">
                  {explanationText}
                </p>

                <div className="pt-3 border-t border-zinc-200/80 dark:border-white/[0.06] space-y-2 text-[11px] text-zinc-600 dark:text-zinc-400 font-mono">
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-600 dark:text-[#d4ff00] font-bold shrink-0">&bull;</span>
                    <span>
                      <strong className="text-zinc-900 dark:text-zinc-200 font-bold">
                        Lift {liftValue.toFixed(2)}x:
                      </strong>{' '}
                      Shoppers holding this basket are {liftValue.toFixed(2)} times more likely to add{' '}
                      {recommendation.item} compared to an unguided customer.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-600 dark:text-[#d4ff00] font-bold shrink-0">&bull;</span>
                    <span>
                      <strong className="text-zinc-900 dark:text-zinc-200 font-bold">
                        Confidence {confValue.toFixed(1)}%:
                      </strong>{' '}
                      When {triggeredItems.length > 0 ? triggeredItems.join(' + ') : 'the basket items'} occurred,
                      the customer co-purchased {recommendation.item} in {confValue.toFixed(1)}% of historical trips.
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-600 dark:text-[#d4ff00] font-bold shrink-0">&bull;</span>
                    <span>
                      <strong className="text-zinc-900 dark:text-zinc-200 font-bold">
                        Support {suppValue.toFixed(2)}%:
                      </strong>{' '}
                      This association appeared in {suppValue.toFixed(2)}% of all 9,835 historical transaction
                      receipts.
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
