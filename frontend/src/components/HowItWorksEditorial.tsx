import React from 'react';

export const HowItWorksEditorial: React.FC = () => {
  const steps = [
    {
      num: '01',
      tag: 'INGESTION',
      title: 'Customer Transactions',
      stat: '9,835 Checkout Trips',
      description: 'Point-of-sale receipt histories containing up to 32 items per transaction across 169 grocery products are parsed and normalized.',
    },
    {
      num: '02',
      tag: 'COMPRESSION',
      title: 'FP-Tree Construction',
      stat: 'Zero Candidate Generation',
      description: 'Items are ordered by descending frequency and organized into an in-memory prefix tree, retaining complete association counts compactly.',
    },
    {
      num: '03',
      tag: 'DISCOVERY',
      title: '1,001 Frequent Itemsets',
      stat: 'Min Support ≥ 0.50%',
      description: 'Recursive conditional pattern bases extract all co-purchase combinations observed in at least 50 shopping trips across the dataset.',
    },
    {
      num: '04',
      tag: 'PRUNING',
      title: '261 High-Lift Rules',
      stat: 'Confidence ≥ 30% | Lift ≥ 2.0x',
      description: 'Rules are statistically verified to ensure directional reliability and strong positive correlation, filtering out spurious pairs.',
    },
    {
      num: '05',
      tag: 'SERVING',
      title: 'Live Basket Inference',
      stat: '< 2ms Response Latency',
      description: 'The shopper’s current basket instantly matches antecedent subsets, ranking recommended products by lift multiplier and probability.',
    },
  ];

  return (
    <section id="how-it-works" className="py-12 md:py-16 relative border-t border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-[#09090c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8 sm:mb-10 space-y-2.5">
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-emerald-600 dark:text-[#d4ff00] font-semibold">
            02 &mdash; THE PIPELINE
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-zinc-950 dark:text-white tracking-tighter">
            Five stages from raw receipts to real-time intelligence.
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
            Deterministic data mining guarantees that every recommendation is traceable to verified supermarket receipts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {steps.map((s, idx) => (
            <div
              key={s.num}
              className="rounded-2xl surface-card p-6 border border-zinc-200 dark:border-white/[0.08] hover:border-emerald-500/50 dark:hover:border-[#d4ff00]/40 transition-all duration-300 flex flex-col justify-between group shadow-sm dark:shadow-none"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono mb-4 pb-3 border-b border-zinc-200/80 dark:border-white/[0.06]">
                  <span className="text-2xl font-black text-zinc-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-[#d4ff00] transition-colors font-sans">
                    {s.num}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 text-[10px] font-bold">
                    {s.tag}
                  </span>
                </div>

                <div className="text-[11px] font-mono text-emerald-600 dark:text-[#d4ff00] font-bold mb-1.5">{s.stat}</div>
                <h3 className="text-lg font-bold text-zinc-950 dark:text-white tracking-tight mb-2">{s.title}</h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{s.description}</p>
              </div>

              <div className="pt-6 mt-6 border-t border-zinc-200/60 dark:border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-700 dark:group-hover:text-zinc-400 transition-colors">
                <span>STAGE {idx + 1}</span>
                <span>&rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
