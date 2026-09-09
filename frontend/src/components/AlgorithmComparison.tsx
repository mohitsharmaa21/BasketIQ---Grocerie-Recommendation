import React from 'react';
import { Check } from 'lucide-react';
import { BenchmarkRow } from '../types';

interface AlgorithmComparisonProps {
  benchmarks?: BenchmarkRow[];
}

export const AlgorithmComparison: React.FC<AlgorithmComparisonProps> = ({ benchmarks }) => {
  const comparisonItems = benchmarks && benchmarks.length > 0
    ? benchmarks.map(b => ({
        label: b.metric,
        apriori: b.apriori,
        fpGrowth: b.fp_growth,
        note: b.variance
      }))
    : [
        { label: 'Frequent Itemsets', apriori: '1,001', fpGrowth: '1,001', note: 'Identical Itemset Coverage' },
        { label: 'Final Association Rules', apriori: '261', fpGrowth: '261', note: 'Exact Mathematical Parity' },
        { label: 'Minimum Support Gate', apriori: '0.50%', fpGrowth: '0.50%', note: 'Pruning Threshold' },
        { label: 'Minimum Confidence Gate', apriori: '30.0%', fpGrowth: '30.0%', note: 'Pruning Threshold' },
        { label: 'Minimum Lift Multiplier', apriori: '2.00x', fpGrowth: '2.00x', note: 'Affinity Threshold' },
        { label: 'Average Rule Support', apriori: '0.8019%', fpGrowth: '0.8019%', note: 'Identical Mean Support' },
        { label: 'Average Rule Confidence', apriori: '45.46%', fpGrowth: '45.46%', note: 'Identical Mean Confidence' },
        { label: 'Average Rule Lift', apriori: '2.57x', fpGrowth: '2.57x', note: 'Identical Mean Multiplier' },
      ];

  return (
    <section id="benchmarks" className="py-12 md:py-16 relative border-t border-zinc-200/80 dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8 sm:mb-10 space-y-2.5">
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-emerald-600 dark:text-[#d4ff00] font-semibold">
            03 &mdash; DUAL-PATH BENCHMARK
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-zinc-950 dark:text-white tracking-tighter font-sans">
            Two paths. One result.
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
            Both algorithms produced equivalent final recommendation quality on this dataset. FP-Growth was selected because it required less execution time.
          </p>
        </div>

        <div className="rounded-3xl surface-card p-6 sm:p-10 border border-zinc-200 dark:border-white/[0.08] shadow-xl dark:shadow-2xl">
          <div className="grid grid-cols-12 gap-4 pb-6 border-b border-zinc-200/80 dark:border-white/[0.08] text-xs font-mono tracking-widest uppercase">
            <div className="col-span-5 text-zinc-600 dark:text-zinc-400 font-bold">Metric Dimension</div>
            <div className="col-span-3 text-zinc-600 dark:text-zinc-400 font-bold text-center">Apriori Algorithm</div>
            <div className="col-span-4 text-emerald-600 dark:text-[#d4ff00] font-bold text-right flex items-center justify-end gap-1.5">
              <span>FP-Growth (Selected)</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-600 dark:bg-[#d4ff00] text-white dark:text-zinc-950 text-[9px] font-black">DEPLOYED</span>
            </div>
          </div>

          <div className="divide-y divide-zinc-200/60 dark:divide-white/[0.04]">
            {comparisonItems.map(item => (
              <div
                key={item.label}
                className="grid grid-cols-12 gap-4 py-4 sm:py-5 items-center hover:bg-zinc-50 dark:hover:bg-white/[0.02] transition-colors rounded-xl px-2"
              >
                <div className="col-span-5">
                  <div className="text-sm sm:text-base font-bold text-zinc-950 dark:text-white tracking-tight">{item.label}</div>
                  <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">{item.note}</div>
                </div>

                <div className="col-span-3 text-center font-mono text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-tabular">
                  {item.apriori}
                </div>

                <div className="col-span-4 text-right font-mono text-base sm:text-lg font-black text-emerald-600 dark:text-[#d4ff00] font-tabular">
                  {item.fpGrowth}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-zinc-200/80 dark:border-white/[0.08] grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-semibold">
                Algorithmic Mechanism
              </span>
              <h4 className="text-base font-bold text-zinc-950 dark:text-white tracking-tight">
                Candidate Generation vs. Prefix Tree Compression
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Apriori repeatedly rescans transactions and generates combinations. FP-Growth compresses transactions once into an in-memory tree, mining rules via conditional pattern recursion.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-black/40 border border-zinc-200/80 dark:border-white/[0.06] text-xs text-zinc-700 dark:text-zinc-300 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-zinc-950 dark:text-white">
                <Check className="w-4 h-4 text-emerald-600 dark:text-[#d4ff00]" />
                <span>Production Deployment Decision</span>
              </div>
              <p className="text-zinc-600 dark:text-zinc-400 text-[11px] leading-relaxed">
                &ldquo;On this dataset, FP-Growth achieved equivalent final rule results with lower execution time, making it the preferred implementation for deployment.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
