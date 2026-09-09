import React, { useState, useRef } from 'react';
import { Sparkles, AlertCircle, RefreshCw, Clock, Server } from 'lucide-react';
import { ProductItem, RecommendationItem } from '../../types';
import { apiService } from '../../services/api';
import { ProductSearch } from './ProductSearch';
import { BasketView } from './BasketView';
import { RecommendationCard } from './RecommendationCard';
import { EmptyState } from './EmptyState';

interface RecommenderSectionProps {
  products: ProductItem[];
  defaultBasket?: string[];
}

export const RecommenderSection: React.FC<RecommenderSectionProps> = ({
  products,
  defaultBasket = ['whole milk', 'yogurt'],
}) => {
  const [selectedItems, setSelectedItems] = useState<string[]>(defaultBasket);
  const [topN, setTopN] = useState<number>(8);
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStage, setLoadingStage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [hasRequested, setHasRequested] = useState<boolean>(false);
  const [source, setSource] = useState<string | null>(null);
  const [executionTimeMs, setExecutionTimeMs] = useState<number | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleAddItem = (item: string) => {
    if (!selectedItems.includes(item)) {
      setSelectedItems(prev => [...prev, item]);
      setError(null);
    }
  };

  const handleToggleItem = (item: string) => {
    if (selectedItems.includes(item)) {
      setSelectedItems(prev => prev.filter(i => i !== item));
    } else {
      setSelectedItems(prev => [...prev, item]);
    }
    setError(null);
  };

  const handleRemoveItem = (item: string) => {
    setSelectedItems(prev => prev.filter(i => i !== item));
  };

  const handleClearBasket = () => {
    setSelectedItems([]);
    setRecommendations([]);
    setHasRequested(false);
    setError(null);
  };

  const handleApplyPreset = (items: string[]) => {
    setSelectedItems(items);
    setError(null);
  };

  const scrollToResults = () => {
    if (resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleGetRecommendations = async () => {
    if (selectedItems.length === 0) {
      setError('Please add at least one grocery item to your basket.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setLoadingStage('Scanning basket items...');
    setHasRequested(true);
    setExpandedCardId(null);

    // Smoothly float/scroll down to results view
    setTimeout(scrollToResults, 100);

    try {
      setTimeout(() => setLoadingStage('Finding relevant associations...'), 150);

      const response = await apiService.getRecommendations(selectedItems, topN);
      setRecommendations(response.recommendations);
      setSource(response.source);
      setExecutionTimeMs(response.execution_time_ms);
      setExpandedCardId(null);

      // Re-align scroll once cards render
      setTimeout(scrollToResults, 150);
    } catch (err: any) {
      setError(err.message || 'Unable to reach the recommendation service right now. Please try again.');
      setRecommendations([]);
      setExpandedCardId(null);
      setTimeout(scrollToResults, 100);
    } finally {
      setIsLoading(false);
      setLoadingStage('');
    }
  };

  return (
    <section id="recommender" className="py-12 md:py-16 relative border-t border-zinc-200/80 dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-[#d4ff00]/10 border border-emerald-200 dark:border-[#d4ff00]/25 text-emerald-700 dark:text-[#d4ff00] text-[11px] font-mono uppercase tracking-widest font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Core Engine</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-zinc-950 dark:text-white tracking-tighter">
            Build Your Shopping Basket
          </h2>

          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed font-normal">
            Select what you&rsquo;re already buying and let the model find relevant product associations.
          </p>
        </div>

        {/* 2-Column Balanced Workstation Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
          {/* Left Column: Product Search & Category Shelf */}
          <div className="lg:col-span-7 rounded-3xl surface-card p-6 sm:p-7 space-y-6 border border-zinc-200 dark:border-white/[0.08] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-200/80 dark:border-white/[0.06]">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">Inventory Catalog</div>
                  <h3 className="text-base font-extrabold text-zinc-950 dark:text-white tracking-tight">Verified Grocery Vocabulary</h3>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.06] text-zinc-600 dark:text-zinc-400">
                  {products.length} Products
                </span>
              </div>

              <ProductSearch
                products={products}
                selectedItems={selectedItems}
                onAddItem={handleAddItem}
                onToggleItem={handleToggleItem}
              />
            </div>
          </div>

          {/* Right Column: Basket Canvas & Integrated Prediction Trigger CTA */}
          <div className="lg:col-span-5 flex flex-col">
            <BasketView
              selectedItems={selectedItems}
              onRemoveItem={handleRemoveItem}
              onClearBasket={handleClearBasket}
              onApplyPreset={handleApplyPreset}
              topN={topN}
              onTopNChange={setTopN}
              onGetRecommendations={handleGetRecommendations}
              isLoading={isLoading}
            />
          </div>
        </div>

        {/* Floating Target Results Anchor */}
        <div ref={resultsRef} className="scroll-mt-28">
          {isLoading && (
            <div className="max-w-md mx-auto my-12 p-6 rounded-2xl surface-card text-center space-y-3 border border-emerald-500/30 dark:border-[#d4ff00]/30 shadow-lg animate-fadeIn">
              <div className="flex items-center justify-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-[#d4ff00] animate-ping"></span>
                <span className="text-sm font-bold text-zinc-950 dark:text-white tracking-tight">{loadingStage}</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                Querying 261 deployed FP-Growth association rules
              </p>
            </div>
          )}

          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-300 text-sm flex items-start justify-between gap-3 max-w-2xl mx-auto my-8 animate-fadeIn">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold text-red-700 dark:text-red-200">Recommendation Engine Notice:</strong>
                  <p className="mt-0.5 text-xs text-red-600 dark:text-red-300/90">{error}</p>
                </div>
              </div>
              <button
                onClick={handleGetRecommendations}
                className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-xs font-bold text-red-700 dark:text-red-200 flex items-center gap-1 shrink-0 transition-colors"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {hasRequested && !isLoading && (
            <div className="space-y-8 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-4 border-b border-zinc-200/80 dark:border-white/[0.08]">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-600 dark:text-[#d4ff00] font-bold">
                    MODEL OUTPUT // 261 ACTIVE RULES
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-black text-zinc-950 dark:text-white tracking-tighter mt-1 flex items-center gap-3">
                    <span>Recommended for Your Basket</span>
                    {recommendations.length > 0 && (
                      <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-emerald-100 dark:bg-[#d4ff00]/10 border border-emerald-200 dark:border-[#d4ff00]/25 text-emerald-700 dark:text-[#d4ff00]">
                        {recommendations.length} MATCHES
                      </span>
                    )}
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.06]">
                    <Server className="w-3.5 h-3.5 text-emerald-600 dark:text-[#d4ff00]" />
                    <span>{source === 'databricks' ? 'Databricks Serving' : 'FP-Growth Model Engine'}</span>
                  </span>
                  {executionTimeMs !== null && (
                    <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.06] text-zinc-500 dark:text-zinc-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{executionTimeMs}ms</span>
                    </span>
                  )}
                </div>
              </div>

              {recommendations.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                  {recommendations.map((rec, idx) => {
                    const cardId = `${rec.item}-${idx}`;
                    return (
                      <RecommendationCard
                        key={cardId}
                        recommendation={rec}
                        onAddToBasket={handleAddItem}
                        isInBasket={selectedItems.includes(rec.item)}
                        isExpanded={expandedCardId === cardId}
                        onToggleExpand={() =>
                          setExpandedCardId(prev => (prev === cardId ? null : cardId))
                        }
                      />
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  onAddRecommendedPreset={() => {
                    setSelectedItems(['whole milk', 'yogurt']);
                  }}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
