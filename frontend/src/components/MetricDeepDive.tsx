import React, { useState } from 'react';
import { Percent, Compass, Zap, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const MetricDeepDive: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState<'lift' | 'confidence' | 'support'>('lift');
  const [showMath, setShowMath] = useState(false);

  return (
    <section className="py-12 md:py-16 border-t border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-[#09090c]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8 sm:mb-10 space-y-2.5">
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-emerald-600 dark:text-[#d4ff00] font-semibold">
            04 &mdash; METRIC FOUNDATIONS
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tighter">
            Evaluating Association Quality
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
            Every product recommendation is governed by three statistical pillars that guard against spurious correlations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <button
            onClick={() => setActiveMetric('lift')}
            className={`p-5 rounded-2xl text-left transition-all border ${
              activeMetric === 'lift'
                ? 'surface-card border-emerald-500 dark:border-[#d4ff00]/50 shadow-md'
                : 'bg-zinc-50 dark:bg-zinc-900/40 hover:bg-zinc-100 dark:hover:bg-zinc-900 border-zinc-200 dark:border-white/[0.06] text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <Compass className={`w-5 h-5 ${activeMetric === 'lift' ? 'text-emerald-600 dark:text-[#d4ff00]' : 'text-zinc-400 dark:text-zinc-500'}`} />
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Pillar 01</span>
            </div>
            <div className="text-lg font-bold text-zinc-950 dark:text-white tracking-tight">Lift Multiplier</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">&ge; 2.00x Strength Gate</div>
          </button>

          <button
            onClick={() => setActiveMetric('confidence')}
            className={`p-5 rounded-2xl text-left transition-all border ${
              activeMetric === 'confidence'
                ? 'surface-card border-emerald-500 dark:border-[#d4ff00]/50 shadow-md'
                : 'bg-zinc-50 dark:bg-zinc-900/40 hover:bg-zinc-100 dark:hover:bg-zinc-900 border-zinc-200 dark:border-white/[0.06] text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <Zap className={`w-5 h-5 ${activeMetric === 'confidence' ? 'text-emerald-600 dark:text-[#d4ff00]' : 'text-zinc-400 dark:text-zinc-500'}`} />
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Pillar 02</span>
            </div>
            <div className="text-lg font-bold text-zinc-950 dark:text-white tracking-tight">Confidence</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">&ge; 30.0% Directional Gate</div>
          </button>

          <button
            onClick={() => setActiveMetric('support')}
            className={`p-5 rounded-2xl text-left transition-all border ${
              activeMetric === 'support'
                ? 'surface-card border-emerald-500 dark:border-[#d4ff00]/50 shadow-md'
                : 'bg-zinc-50 dark:bg-zinc-900/40 hover:bg-zinc-100 dark:hover:bg-zinc-900 border-zinc-200 dark:border-white/[0.06] text-zinc-600 dark:text-zinc-400'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <Percent className={`w-5 h-5 ${activeMetric === 'support' ? 'text-emerald-600 dark:text-[#d4ff00]' : 'text-zinc-400 dark:text-zinc-500'}`} />
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Pillar 03</span>
            </div>
            <div className="text-lg font-bold text-zinc-950 dark:text-white tracking-tight">Support</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">&ge; 0.50% Frequency Gate</div>
          </button>
        </div>

        <div className="rounded-3xl surface-card p-6 sm:p-8 border border-zinc-200 dark:border-white/[0.08] space-y-6 shadow-sm dark:shadow-none">
          {activeMetric === 'lift' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-[#d4ff00] font-bold">
                CORE MULTIPLIER
              </div>
              <h3 className="text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
                &ldquo;How much stronger is the association compared with chance?&rdquo;
              </h3>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Lift measures the correlation intensity between the customer&rsquo;s basket and the suggested product. A lift of 1.0 indicates that two products are independent and bought together merely by chance. Any lift above 2.0x indicates a powerful behavioral affinity where buying Product A makes purchasing Product B at least twice as probable.
              </p>
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-black/40 border border-zinc-200/80 dark:border-white/[0.06] text-xs text-zinc-700 dark:text-zinc-300">
                <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">Benchmark Example:</span> The association <span className="text-zinc-950 dark:text-white font-semibold">pip fruit, root vegetables &rarr; other vegetables</span> achieves a lift of <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">4.72x</span>, meaning shoppers are nearly 5 times more likely to add vegetables than an unguided shopper.
              </div>
            </div>
          )}

          {activeMetric === 'confidence' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-[#d4ff00] font-bold">
                DIRECTIONAL PROBABILITY
              </div>
              <h3 className="text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
                &ldquo;When the antecedent occurs, how often does the consequent occur?&rdquo;
              </h3>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Confidence represents the conditional probability $P(Consequent \mid Antecedent)$. It measures how consistently a recommendation proves correct once the shopper places the triggering products into their basket. Our model discards any rule with confidence below 30%.
              </p>
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-black/40 border border-zinc-200/80 dark:border-white/[0.06] text-xs text-zinc-700 dark:text-zinc-300">
                <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">Benchmark Example:</span> <span className="text-zinc-950 dark:text-white font-semibold">butter, root vegetables &rarr; whole milk</span> has a confidence of <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">63.78%</span>. Nearly two-thirds of customers with butter and root vegetables also purchased milk.
              </div>
            </div>
          )}

          {activeMetric === 'support' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-[#d4ff00] font-bold">
                FREQUENCY FLOOR
              </div>
              <h3 className="text-2xl font-black text-zinc-950 dark:text-white tracking-tight">
                &ldquo;How common is this complete association across all baskets?&rdquo;
              </h3>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Support evaluates the total prevalence of the rule across all 9,835 customer checkout trips. Setting a minimum support of 0.50% guarantees that a rule occurred in at least 50 historical customer receipts, weeding out unique, idiosyncratic single-customer trips.
              </p>
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-black/40 border border-zinc-200/80 dark:border-white/[0.06] text-xs text-zinc-700 dark:text-zinc-300">
                <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">Benchmark Example:</span> <span className="text-zinc-950 dark:text-white font-semibold">root vegetables &rarr; other vegetables</span> achieves a support of <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">4.74%</span>, appearing in over 466 real shopping transactions.
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-zinc-200/80 dark:border-white/[0.06]">
            <button
              onClick={() => setShowMath(!showMath)}
              className="flex items-center justify-between w-full text-xs font-mono text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>FORMAL MATHEMATICAL DEFINITIONS &amp; NOTATION</span>
              </span>
              <span>{showMath ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}</span>
            </button>

            {showMath && (
              <div className="mt-3 p-4 rounded-xl bg-zinc-100 dark:bg-black/50 border border-zinc-200 dark:border-white/[0.06] font-mono text-xs text-zinc-800 dark:text-zinc-300 space-y-2.5 animate-fadeIn">
                <div>
                  <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">Support(A &rarr; B)</span> = &sigma;(A &cup; B) / |D|
                </div>
                <div>
                  <span className="text-zinc-950 dark:text-white font-bold">Confidence(A &rarr; B)</span> = Support(A &cup; B) / Support(A)
                </div>
                <div>
                  <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">Lift(A &rarr; B)</span> = Confidence(A &rarr; B) / Support(B) = Support(A &cup; B) / (Support(A) &times; Support(B))
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
