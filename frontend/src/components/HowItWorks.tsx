import React from 'react';
import { Database, GitBranch, Scale, Filter, ArrowRight, Zap, ShoppingBag } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Customer Transactions',
      icon: Database,
      highlight: '9,835 Transactions',
      description: 'Point-of-sale grocery baskets containing up to 32 items per transaction across 169 unique grocery items are ingested and normalized.',
      badge: 'Data Ingestion',
      badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20'
    },
    {
      step: '02',
      title: 'FP-Growth Mining',
      icon: GitBranch,
      highlight: '1,001 Frequent Itemsets',
      description: 'Compresses transactions into a memory-efficient FP-Tree. Discovers itemsets without combinatorial candidate generation passes.',
      badge: 'Frequent Pattern Trees',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
    },
    {
      step: '03',
      title: 'Rule Evaluation',
      icon: Scale,
      highlight: 'Support, Confidence, Lift',
      description: 'Every potential rule is rigorously measured to determine statistical significance, directional probability, and independence multiplier.',
      badge: 'Multi-Metric Filtering',
      badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'
    },
    {
      step: '04',
      title: '261 Strong Rules',
      icon: Filter,
      highlight: 'Strict Thresholds',
      description: 'Support ≥ 0.50%, Confidence ≥ 30.0%, and Lift ≥ 2.00x filter out noise, leaving only actionable, high-conviction grocery affinities.',
      badge: 'Filtered Deployment',
      badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20'
    },
    {
      step: '05',
      title: 'Basket Recommendation',
      icon: ShoppingBag,
      highlight: 'Real-Time Inference',
      description: 'The shopper’s live basket matches antecedent subsets in milliseconds, ranking recommended products by lift and rule reliability.',
      badge: 'Instant Serving',
      badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/20'
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 relative border-t border-white/5 bg-zinc-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>Algorithmic Pipeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            How The Recommendation Engine Works
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            From raw checkout receipts to instantaneous sub-millisecond association lookup.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {steps.map((s, idx) => {
            const IconComponent = s.icon;
            return (
              <div
                key={s.step}
                className="relative rounded-2xl glass-panel p-5 flex flex-col justify-between border border-white/10 hover:border-emerald-500/30 transition-all duration-300 group hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-zinc-500 group-hover:text-emerald-400 transition-colors">
                      STEP {s.step}
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${s.badgeColor}`}>
                      {s.badge}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-center mb-3 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-colors">
                    <IconComponent className="w-5 h-5 text-emerald-400" />
                  </div>

                  <h3 className="text-base font-bold text-white mb-1 tracking-tight">{s.title}</h3>
                  <div className="text-xs font-semibold text-emerald-400 mb-2">{s.highlight}</div>

                  <p className="text-xs text-zinc-400 leading-relaxed">{s.description}</p>
                </div>

                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-zinc-600">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 p-4 rounded-xl bg-zinc-900/60 border border-white/5 max-w-2xl mx-auto text-center text-xs text-zinc-400">
          <span className="text-emerald-400 font-semibold">Deterministic &amp; Auditable:</span> Every recommendation is back-referenced to an exact rule ID and mathematical co-occurrence frequency, avoiding unpredictable generative hallucinations.
        </div>
      </div>
    </section>
  );
};
