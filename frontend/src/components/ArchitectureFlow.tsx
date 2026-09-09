import React from 'react';
import { Database, Binary, GitFork, CheckCheck, Cpu, Cloud, Server, Monitor, ShieldCheck } from 'lucide-react';

export const ArchitectureFlow: React.FC = () => {
  const pipeline = [
    { name: 'Grocery Transactions', detail: '9,835 point-of-sale receipts', icon: Database, tag: 'Raw Data' },
    { name: 'Data Preparation', detail: 'One-hot encoding & normalization', icon: Binary, tag: 'ETL' },
    { name: 'FP-Growth Mining', detail: 'Tree compression without candidates', icon: GitFork, tag: 'Algorithm' },
    { name: '1,001 Frequent Itemsets', detail: 'Min support ≥ 0.50%', icon: CheckCheck, tag: 'Itemsets' },
    { name: 'Association Rules', detail: 'Confidence ≥ 30% & Lift ≥ 2.0x', icon: Cpu, tag: 'Rules' },
    { name: '261 Final Rules', detail: 'Verified high-lift production rules', icon: ShieldCheck, tag: 'Model Core' },
    { name: 'MLflow & Databricks', detail: 'Artifact registry & serving endpoint', icon: Cloud, tag: 'Serving' },
    { name: 'FastAPI Backend', detail: 'Secure gateway & token shielding', icon: Server, tag: 'API Layer' },
    { name: 'BasketIQ Frontend', detail: 'React + TypeScript + Tailwind', icon: Monitor, tag: 'Interface' },
  ];

  return (
    <section id="architecture" className="py-12 md:py-16 relative border-t border-zinc-200/80 dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8 sm:mb-10 space-y-2.5">
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-emerald-600 dark:text-[#d4ff00] font-semibold">
            05 &mdash; FULL-STACK ARCHITECTURE
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-zinc-950 dark:text-white tracking-tighter">
            End-to-End MLOps Pipeline
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
            From raw transaction ingestion to Databricks model serving and token-shielded frontend inference.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pipeline.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.name}
                className="surface-card rounded-2xl p-5 border border-zinc-200 dark:border-white/[0.08] hover:border-emerald-500/50 dark:hover:border-[#d4ff00]/40 transition-all flex flex-col justify-between group shadow-sm dark:shadow-none"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-200/80 dark:border-white/[0.06]">
                    <span className="text-[10px] font-mono font-bold text-zinc-400 dark:text-zinc-500 group-hover:text-emerald-600 dark:group-hover:text-[#d4ff00] transition-colors">
                      STAGE 0{idx + 1}
                    </span>
                    <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400">
                      {item.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] flex items-center justify-center text-emerald-600 dark:text-[#d4ff00] shrink-0 group-hover:bg-emerald-50 dark:group-hover:bg-[#d4ff00]/10 transition-colors">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-zinc-950 dark:text-white tracking-tight">{item.name}</h4>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">{item.detail}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-zinc-200/60 dark:border-white/[0.04] flex items-center justify-between text-[10px] font-mono text-zinc-400 dark:text-zinc-600">
                  <span>DEPLOYED</span>
                  <span>ACTIVE</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
