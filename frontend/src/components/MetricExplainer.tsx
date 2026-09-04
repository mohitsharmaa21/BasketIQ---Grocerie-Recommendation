import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, BookOpen, Percent, Flame, Compass } from 'lucide-react';

export const MetricExplainer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'support' | 'confidence' | 'lift'>('lift');
  const [showFormulas, setShowFormulas] = useState(false);

  return (
    <section className="py-16 border-t border-white/5 bg-zinc-950/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Interactive Guide</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Understanding Association Rule Metrics
          </h3>
          <p className="text-sm text-zinc-400">
            How data scientists evaluate whether product pairings are statistically genuine.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <button
            onClick={() => setActiveTab('support')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'support'
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-lg shadow-sky-500/10'
                : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/5'
            }`}
          >
            1. Support (Popularity)
          </button>
          <button
            onClick={() => setActiveTab('confidence')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'confidence'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-lg shadow-emerald-500/10'
                : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/5'
            }`}
          >
            2. Confidence (Directional Probability)
          </button>
          <button
            onClick={() => setActiveTab('lift')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'lift'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-lg shadow-purple-500/10'
                : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/5'
            }`}
          >
            3. Lift (Correlation Multiplier)
          </button>
        </div>

        {/* Tab Content Display */}
        <div className="rounded-2xl glass-panel p-6 sm:p-8 border border-white/10">
          {activeTab === 'support' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center gap-2 text-sky-400 text-sm font-bold">
                <Percent className="w-4 h-4" />
                <span>Support: &ldquo;How common is this association across all baskets?&rdquo;</span>
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed">
                Support measures the absolute proportion of transactions in the entire database that contain both item A and item B together. A rule with low support might just be a rare co-incidence, which is why our system filters out anything occurring in fewer than 0.50% of shopping trips.
              </p>
              <div className="p-4 rounded-xl bg-zinc-900 border border-white/5 text-xs text-zinc-300 space-y-1.5">
                <strong className="text-white">Retail Interpretation:</strong>
                <p className="text-zinc-400">
                  If 100 out of 10,000 shoppers purchase whole milk and yogurt together, the support is 1.0%. It tells the retailer how much sales volume this rule represents.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'confidence' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold">
                <Flame className="w-4 h-4" />
                <span>Confidence: &ldquo;When the antecedent occurs, how often does the consequent occur?&rdquo;</span>
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed">
                Confidence is the conditional probability that a customer will buy product B, given that they have already placed product A into their basket. We enforce a minimum confidence of 30%, guaranteeing that at least 3 out of 10 times the basket is seen, the recommendation holds true.
              </p>
              <div className="p-4 rounded-xl bg-zinc-900 border border-white/5 text-xs text-zinc-300 space-y-1.5">
                <strong className="text-white">Retail Interpretation:</strong>
                <p className="text-zinc-400">
                  If 60% of people who put whole milk and yogurt into their basket also add other vegetables, the confidence is 60%. It answers: &ldquo;How reliable is this recommendation for this specific basket?&rdquo;
                </p>
              </div>
            </div>
          )}

          {activeTab === 'lift' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center gap-2 text-purple-400 text-sm font-bold">
                <Compass className="w-4 h-4" />
                <span>Lift: &ldquo;How much stronger is the association compared with random chance?&rdquo;</span>
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed">
                Lift measures how much more likely product B is bought when product A is bought, compared to when product B is bought in general.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-zinc-900 border border-white/5">
                  <div className="font-bold text-zinc-400 mb-1">Lift = 1.0</div>
                  <p className="text-zinc-500">Items A and B are statistically independent. Buying A gives zero advantage in predicting B.</p>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900 border border-white/5">
                  <div className="font-bold text-red-400 mb-1">Lift &lt; 1.0</div>
                  <p className="text-zinc-500">Negative affinity. Customers buying A are actually less likely to purchase B.</p>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900 border border-emerald-500/30">
                  <div className="font-bold text-emerald-400 mb-1">Lift &ge; 2.0x (Our Standard)</div>
                  <p className="text-zinc-300">Strong positive association. The co-purchase rate is at least double random chance!</p>
                </div>
              </div>
            </div>
          )}

          {/* Expandable Mathematical Formulas */}
          <div className="mt-6 pt-4 border-t border-white/5">
            <button
              onClick={() => setShowFormulas(!showFormulas)}
              className="flex items-center justify-between w-full text-xs text-zinc-400 hover:text-white transition-colors"
            >
              <span className="font-medium flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-zinc-500" />
                Show mathematical formulas & definitions
              </span>
              {showFormulas ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showFormulas && (
              <div className="mt-3 p-4 rounded-xl bg-zinc-900/90 border border-white/5 text-xs text-zinc-400 space-y-3 font-mono">
                <div>
                  <span className="text-sky-400 font-bold">Support(A &rarr; B)</span> = Count(A &cup; B) / Total Transactions (N)
                </div>
                <div>
                  <span className="text-emerald-400 font-bold">Confidence(A &rarr; B)</span> = Support(A &cup; B) / Support(A) = P(B | A)
                </div>
                <div>
                  <span className="text-purple-400 font-bold">Lift(A &rarr; B)</span> = Support(A &cup; B) / (Support(A) &times; Support(B)) = Confidence(A &rarr; B) / Support(B)
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
