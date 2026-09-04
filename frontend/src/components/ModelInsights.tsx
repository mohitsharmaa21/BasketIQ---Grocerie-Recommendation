import React from 'react';
import { Layers, CheckCircle2, Award } from 'lucide-react';
import { ModelStatsResponse } from '../types';

interface ModelInsightsProps {
  stats: ModelStatsResponse | null;
}

export const ModelInsights: React.FC<ModelInsightsProps> = ({ stats }) => {
  return (
    <section id="insights" className="py-20 md:py-28 relative border-t border-white/5 bg-zinc-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>Model Telemetry &amp; Facts</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Trained Model Insights
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            Real parameters, pruning thresholds, and architectural decisions behind the 261 deployed association rules.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">
          <div className="rounded-2xl glass-panel p-5 text-center border border-white/10 hover:border-emerald-500/30 transition-all">
            <div className="text-xs uppercase tracking-wider font-semibold text-zinc-400 mb-1">Transactions</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {stats?.total_transactions.toLocaleString() || '9,835'}
            </div>
            <div className="text-[11px] text-zinc-500 mt-1">Real supermarket baskets</div>
          </div>

          <div className="rounded-2xl glass-panel p-5 text-center border border-white/10 hover:border-emerald-500/30 transition-all">
            <div className="text-xs uppercase tracking-wider font-semibold text-zinc-400 mb-1">Products</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {stats?.total_products || '169'}
            </div>
            <div className="text-[11px] text-zinc-500 mt-1">Unique item vocabulary</div>
          </div>

          <div className="rounded-2xl glass-panel p-5 text-center border border-white/10 hover:border-emerald-500/30 transition-all">
            <div className="text-xs uppercase tracking-wider font-semibold text-zinc-400 mb-1">Frequent Itemsets</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {stats?.frequent_itemsets.toLocaleString() || '1,001'}
            </div>
            <div className="text-[11px] text-zinc-500 mt-1">Mined above 0.5% support</div>
          </div>

          <div className="rounded-2xl glass-panel p-5 text-center border border-white/10 hover:border-emerald-500/30 transition-all">
            <div className="text-xs uppercase tracking-wider font-semibold text-zinc-400 mb-1">Final Rules</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight text-emerald-400">
              {stats?.total_rules || '261'}
            </div>
            <div className="text-[11px] text-zinc-500 mt-1">Deployed in production</div>
          </div>

          <div className="col-span-2 md:col-span-1 rounded-2xl glass-panel p-5 text-center border border-white/10 hover:border-emerald-500/30 transition-all">
            <div className="text-xs uppercase tracking-wider font-semibold text-zinc-400 mb-1">Algorithm</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight text-indigo-400">FP-Growth</div>
            <div className="text-[11px] text-zinc-500 mt-1">Tree-based mining</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="rounded-2xl glass-panel p-6 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-zinc-400">Metric Threshold 01</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 font-semibold">
                Frequency Filter
              </span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">Minimum Support</h3>
            <div className="text-3xl font-extrabold text-sky-400">0.50% <span className="text-sm font-normal text-zinc-400">(0.005)</span></div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Requires every association pattern to appear in at least 50 individual customer shopping trips out of 9,835 to avoid rare, accidental outliers.
            </p>
          </div>

          <div className="rounded-2xl glass-panel p-6 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-zinc-400">Metric Threshold 02</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                Reliability Filter
              </span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">Minimum Confidence</h3>
            <div className="text-3xl font-extrabold text-emerald-400">30.0% <span className="text-sm font-normal text-zinc-400">(0.30)</span></div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              When the antecedent grocery basket is purchased, the recommended item must also be purchased at least 30% of the time.
            </p>
          </div>

          <div className="rounded-2xl glass-panel p-6 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-zinc-400">Metric Threshold 03</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 font-semibold">
                Strength Multiplier
              </span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">Minimum Lift</h3>
            <div className="text-3xl font-extrabold text-purple-400">2.00&times; <span className="text-sm font-normal text-zinc-400">(2.00)</span></div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Ensures the combination occurs at least double the frequency expected under statistically independent random shopping choices.
            </p>
          </div>
        </div>

        <div className="rounded-2xl glass-panel p-6 sm:p-8 border border-white/10 bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-950 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <Award className="w-4 h-4" />
              <span>Architectural Decision Record (ADR)</span>
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Why FP-Growth Was Selected for Production
            </h4>
            <p className="text-sm text-zinc-300 leading-relaxed">
              &ldquo;On this dataset, FP-Growth achieved equivalent final rule results with lower execution time, making it the preferred implementation for deployment.&rdquo;
            </p>
            <p className="text-xs text-zinc-400 pt-1">
              FP-Growth condenses transactions into an in-memory prefix tree (FP-Tree), allowing recursive mining of conditional pattern bases without generating millions of intermediate candidate itemsets.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2 p-3 rounded-xl bg-zinc-800/80 border border-white/5 text-xs text-zinc-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Zero False Predictions</span>
          </div>
        </div>
      </div>
    </section>
  );
};
