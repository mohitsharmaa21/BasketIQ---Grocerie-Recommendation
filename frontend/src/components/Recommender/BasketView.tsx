import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Trash2, Check, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { PremiumButton } from '../ui/PremiumButton';

interface BasketViewProps {
  selectedItems: string[];
  onRemoveItem: (item: string) => void;
  onClearBasket: () => void;
  onApplyPreset: (items: string[]) => void;
  topN: number;
  onTopNChange: (n: number) => void;
  onGetRecommendations: () => void;
  isLoading: boolean;
}

export const BasketView: React.FC<BasketViewProps> = ({
  selectedItems,
  onRemoveItem,
  onClearBasket,
  onApplyPreset,
  topN,
  onTopNChange,
  onGetRecommendations,
  isLoading,
}) => {
  const presets = [
    {
      label: 'Milk + Yogurt',
      items: ['whole milk', 'yogurt'],
      ruleTag: 'Rule #245 (2.05x Lift)',
    },
    {
      label: 'Fruit + Root Veg',
      items: ['pip fruit', 'root vegetables'],
      ruleTag: 'Top Rule #1 (4.72x Lift)',
    },
    {
      label: 'Beef + Vegetables',
      items: ['beef', 'other vegetables'],
      ruleTag: 'Rule #13 (3.69x Lift)',
    },
    {
      label: 'Curd + Tropical Fruit',
      items: ['curd', 'tropical fruit'],
      ruleTag: 'Rule #12 (3.69x Lift)',
    },
  ];

  return (
    <div className="surface-card rounded-2xl p-5 sm:p-6 border border-zinc-200 dark:border-white/[0.08] relative overflow-hidden flex flex-col justify-between h-full">
      {selectedItems.length > 0 && (
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 dark:bg-[#d4ff00]/5 rounded-full blur-2xl pointer-events-none" />
      )}

      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200/80 dark:border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-[#d4ff00]/10 border border-emerald-200 dark:border-[#d4ff00]/25 flex items-center justify-center text-emerald-600 dark:text-[#d4ff00]">
              <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Basket Canvas
              </div>
              <h3 className="text-base font-extrabold text-zinc-950 dark:text-white tracking-tight">Your Basket</h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">
                Add 2–3 products for best recommendations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Animated Item Count Badge */}
            <motion.span
              key={selectedItems.length}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="text-xs font-mono px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 font-semibold"
            >
              {selectedItems.length} {selectedItems.length === 1 ? 'item' : 'items'}
            </motion.span>

            {selectedItems.length > 0 && (
              <button
                onClick={onClearBasket}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                title="Clear basket"
                aria-label="Clear all items in basket"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Selected Items Shelf with Animated Chips */}
        <div className="py-4">
          {selectedItems.length > 0 ? (
            <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto pr-1">
              <AnimatePresence mode="popLayout">
                {selectedItems.map((item, idx) => (
                  <motion.div
                    key={item}
                    layout
                    initial={{ opacity: 0, scale: 0.8, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.15 } }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="group inline-flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900/90 border border-emerald-500/30 dark:border-[#d4ff00]/30 hover:border-emerald-600 dark:hover:border-[#d4ff00] text-zinc-900 dark:text-white text-xs font-medium transition-colors shadow-sm"
                  >
                    <span className="text-emerald-600 dark:text-[#d4ff00] text-[10px] font-mono font-bold">
                      #{idx + 1}
                    </span>
                    <span className="capitalize font-sans font-semibold">{item}</span>
                    <button
                      onClick={() => onRemoveItem(item)}
                      className="p-0.5 rounded-md text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors ml-1"
                      aria-label={`Remove ${item} from basket`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="py-7 text-center rounded-xl bg-zinc-50 dark:bg-black/20 border border-dashed border-zinc-200 dark:border-white/[0.08] p-4">
              <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Basket is empty</p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-600 mt-1">
                Select items from catalog or launch a benchmark pairing below.
              </p>
            </div>
          )}
        </div>

        {/* 1-Click Benchmark Presets */}
        <div className="pt-3 border-t border-zinc-200/80 dark:border-white/[0.06] space-y-2">
          <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 dark:text-zinc-400 font-semibold flex items-center justify-between">
            <span>Verified Benchmark Pairings</span>
            <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">1-Click Test</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {presets.map(p => {
              const isMatching =
                p.items.every(i => selectedItems.includes(i)) && selectedItems.length === p.items.length;
              return (
                <button
                  key={p.label}
                  onClick={() => onApplyPreset(p.items)}
                  className={`p-2 rounded-xl text-left transition-all border ${
                    isMatching
                      ? 'bg-emerald-50 dark:bg-[#d4ff00]/10 border-emerald-300 dark:border-[#d4ff00]/40 text-emerald-800 dark:text-[#d4ff00]'
                      : 'bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900/60 dark:hover:bg-zinc-800/80 border-zinc-200/80 dark:border-white/[0.06] text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  <div className="text-[11px] font-bold tracking-tight truncate flex items-center justify-between">
                    <span>{p.label}</span>
                    {isMatching && <Check className="w-3 h-3 text-emerald-600 dark:text-[#d4ff00]" />}
                  </div>
                  <div className="text-[9px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                    {p.ruleTag}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Integrated Recommendation Trigger & Prediction Controls */}
      <div className="pt-4 mt-4 border-t border-zinc-200/80 dark:border-white/[0.08] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 font-bold">
            <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600 dark:text-[#d4ff00]" />
            <span>Top Predictions:</span>
          </span>
          <div className="flex items-center gap-1 p-0.5 rounded-xl bg-zinc-100 dark:bg-black/40 border border-zinc-200 dark:border-white/[0.06]">
            {[5, 8, 10].map(n => (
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

        {/* Tactile Signature Button with Shimmer Highlight */}
        <PremiumButton
          variant="primary"
          size="md"
          onClick={onGetRecommendations}
          disabled={selectedItems.length === 0}
          isLoading={isLoading}
          loadingText="Finding relevant associations..."
          icon={<ArrowRight className="w-4 h-4" />}
          className="w-full"
        >
          <span>Get Recommendations</span>
          {selectedItems.length > 0 && !isLoading && (
            <span className="text-xs font-mono font-bold opacity-85 ml-1">
              ({selectedItems.length} in basket)
            </span>
          )}
        </PremiumButton>
      </div>
    </div>
  );
};
