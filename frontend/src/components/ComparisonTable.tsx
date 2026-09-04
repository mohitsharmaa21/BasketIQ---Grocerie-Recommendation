import React from 'react';
import { Scale, Check, Zap } from 'lucide-react';
import { BenchmarkRow } from '../types';

interface ComparisonTableProps {
  benchmarks: BenchmarkRow[];
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({ benchmarks }) => {
  return (
    <section id="benchmarks" className="py-20 md:py-24 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <Scale className="w-3.5 h-3.5" />
            <span>Algorithm Evaluation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Apriori vs. FP-Growth Benchmark
          </h2>
          <p className="text-base text-zinc-400">
            A head-to-head empirical evaluation on the 9,835 grocery transaction dataset.
          </p>
        </div>

        <div className="max-w-4xl mx-auto rounded-2xl glass-panel overflow-hidden border border-white/10 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-zinc-900/80">
                  <th className="py-4 px-6 font-semibold text-zinc-300 text-xs uppercase tracking-wider">Evaluation Metric</th>
                  <th className="py-4 px-6 font-semibold text-zinc-400 text-xs uppercase tracking-wider">Apriori Algorithm</th>
                  <th className="py-4 px-6 font-semibold text-emerald-400 text-xs uppercase tracking-wider bg-emerald-500/5">
                    FP-Growth (Selected)
                  </th>
                  <th className="py-4 px-6 font-semibold text-zinc-400 text-xs uppercase tracking-wider">Comparison Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {benchmarks.map((row, idx) => (
                  <tr key={idx} className="hover:bg-zinc-800/40 transition-colors">
                    <td className="py-3.5 px-6 font-medium text-white">{row.metric}</td>
                    <td className="py-3.5 px-6 font-mono text-zinc-300">{row.apriori}</td>
                    <td className="py-3.5 px-6 font-mono font-bold text-emerald-400 bg-emerald-500/5">
                      {row.fp_growth}
                    </td>
                    <td className="py-3.5 px-6 text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1.5 text-zinc-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        {row.variance}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-5 bg-zinc-900/90 border-t border-white/10 text-xs text-zinc-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Zap className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white font-semibold">Evaluation Summary:</strong>
                <p className="text-zinc-400 mt-0.5">
                  Both algorithms produced equivalent final recommendation quality on this dataset. FP-Growth was selected because it required less execution time.
                </p>
              </div>
            </div>
            <span className="shrink-0 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-medium text-[11px]">
              Equal Rule Accuracy
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
