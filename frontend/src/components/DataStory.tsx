import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Database, Grid, GitFork, ShieldCheck, ArrowRight, Activity, Layers, Sparkles } from 'lucide-react';

const AnimatedNumber: React.FC<{ target: number; formatCommas?: boolean }> = ({ target, formatCommas = true }) => {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    const duration = 1200;
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const val = Math.floor(ease * target);
      setCurrent(val);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        setCurrent(target);
      }
    };

    requestAnimationFrame(update);
  }, [hasStarted, target]);

  return (
    <span ref={ref} className="font-mono font-black tabular-nums tracking-tight">
      {formatCommas ? current.toLocaleString() : current}
    </span>
  );
};

export const DataStory: React.FC = () => {
  const stages = [
    {
      id: '01',
      stageTag: 'STAGE 01 // INGESTION',
      metric: 9835,
      unit: 'CHECKOUT TRIPS',
      title: 'POS Transactions',
      icon: Database,
      badge: 'Raw Input',
      badgeColor: 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20',
      description: 'Point-of-sale supermarket receipts recording up to 32 items per trip across real customer baskets.',
      metrics: [
        { label: 'Max Basket Size', value: '32 Items' },
        { label: 'Data Source', value: 'POS Registers' },
        { label: 'Format', value: 'Sparse Matrix' }
      ],
      progressPct: '100%',
      visualType: 'receipt'
    },
    {
      id: '02',
      stageTag: 'STAGE 02 // TAXONOMY',
      metric: 169,
      unit: 'CANONICAL PRODUCTS',
      title: 'Vocabulary Space',
      icon: Grid,
      badge: 'Normalized',
      badgeColor: 'text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20',
      description: 'Zero noisy variations. Every product mapped to clean canonical strings across 8 supermarket departments.',
      metrics: [
        { label: 'Aisles', value: '8 Categories' },
        { label: 'Produce Items', value: '32 SKUs' },
        { label: 'Dairy & Eggs', value: '28 SKUs' }
      ],
      progressPct: '78%',
      visualType: 'aisles'
    },
    {
      id: '03',
      stageTag: 'STAGE 03 // COMPRESSION',
      metric: 1001,
      unit: 'FREQUENT ITEMSETS',
      title: 'FP-Tree Itemsets',
      icon: GitFork,
      badge: 'Min Supp ≥ 0.5%',
      badgeColor: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20',
      description: 'Mined using prefix-tree compression with zero candidate combinations. Only patterns appearing ≥50 times.',
      metrics: [
        { label: 'Support Gate', value: '≥ 0.005' },
        { label: 'Min Occurrences', value: '≥ 50 Trips' },
        { label: 'Scan Passes', value: '2 Passes' }
      ],
      progressPct: '42%',
      visualType: 'tree'
    },
    {
      id: '04',
      stageTag: 'STAGE 04 // SERVING',
      metric: 261,
      unit: 'HIGH-LIFT RULES',
      title: 'Production Model',
      icon: ShieldCheck,
      badge: 'Deployed',
      badgeColor: 'text-emerald-600 dark:text-[#d4ff00] bg-emerald-500/10 dark:bg-[#d4ff00]/10 border-emerald-500/30 dark:border-[#d4ff00]/30',
      description: 'Strict statistical gates: Confidence ≥ 30% and Lift ≥ 2.00x. Deployed to Databricks Serving Endpoint.',
      metrics: [
        { label: 'Min Confidence', value: '≥ 30.0%' },
        { label: 'Min Lift', value: '≥ 2.00x' },
        { label: 'Top Lift Rule', value: '4.72x' }
      ],
      progressPct: '18%',
      visualType: 'rules'
    }
  ];

  return (
    <section id="pipeline-funnel" className="py-12 md:py-16 relative border-t border-zinc-200/80 dark:border-white/[0.06] bg-[#fafafa] dark:bg-[#08080b]">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-emerald-500/[0.03] dark:bg-[#d4ff00]/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-zinc-200/80 dark:border-white/[0.08]">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-zinc-200/70 dark:bg-white/[0.05] border border-zinc-300/80 dark:border-white/[0.08] text-zinc-800 dark:text-zinc-300 text-[10px] font-mono uppercase tracking-widest font-bold">
              <Activity className="w-3 h-3 text-emerald-600 dark:text-[#d4ff00]" />
              <span>Telemetry Funnel // Stage Progression</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-950 dark:text-white">
              Deterministic Data Progression
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
              9,835 point-of-sale checkout trips distilled through the FP-Tree prefix algorithm into 261 high-conviction association rules.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-2 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-white/[0.08] shadow-sm flex items-center gap-3">
              <Layers className="w-4 h-4 text-emerald-600 dark:text-[#d4ff00]" />
              <div className="text-left">
                <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Compression Ratio</div>
                <div className="text-xs font-mono font-bold text-zinc-950 dark:text-white">9,835 &rarr; 261 Rules (97.3% Pruned)</div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Bento Telemetry Funnel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {stages.map((stg) => {
            const IconComp = stg.icon;
            const isFinalStage = stg.id === '04';

            return (
              <motion.div
                key={stg.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: parseInt(stg.id, 10) * 0.08, ease: 'easeOut' }}
                className={`relative rounded-2xl p-5 sm:p-6 transition-all duration-200 flex flex-col justify-between group ${
                  isFinalStage
                    ? 'bg-gradient-to-b from-emerald-500/[0.06] to-transparent dark:from-[#d4ff00]/[0.08] dark:to-transparent border-2 border-emerald-500/40 dark:border-[#d4ff00]/40 shadow-lg shadow-emerald-500/5 dark:shadow-[#d4ff00]/5 hover:border-emerald-500 dark:hover:border-[#d4ff00]'
                    : 'bg-white dark:bg-[#0c0c10] border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.2] shadow-sm hover:shadow-md'
                }`}
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-100 dark:border-white/[0.06]">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-zinc-500 dark:text-zinc-400">
                      {stg.stageTag}
                    </span>
                    <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-md border font-bold ${stg.badgeColor}`}>
                      {stg.badge}
                    </span>
                  </div>

                  {/* Primary Metric Number & Icon */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <div className={`text-4xl sm:text-5xl font-black font-mono tracking-tight ${
                        isFinalStage ? 'text-emerald-600 dark:text-[#d4ff00]' : 'text-zinc-950 dark:text-white'
                      }`}>
                        <AnimatedNumber target={stg.metric} />
                      </div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-bold mt-1">
                        {stg.unit}
                      </div>
                    </div>

                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      isFinalStage
                        ? 'bg-emerald-600 text-white dark:bg-[#d4ff00] dark:text-zinc-950 shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white'
                    }`}>
                      <IconComp className="w-4 h-4 stroke-[2.2]" />
                    </div>
                  </div>

                  {/* Subtitle & Description */}
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-white tracking-tight mt-3 mb-1.5">
                    {stg.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">
                    {stg.description}
                  </p>

                  {/* Micro Visual Artifact */}
                  <div className="my-4 p-2.5 rounded-xl bg-zinc-50 dark:bg-black/30 border border-zinc-200/80 dark:border-white/[0.06] space-y-1.5">
                    {stg.metrics.map((m) => (
                      <div key={m.label} className="flex items-center justify-between text-[11px] font-mono">
                        <span className="text-zinc-500 dark:text-zinc-400">{m.label}</span>
                        <span className={`font-semibold ${isFinalStage ? 'text-emerald-600 dark:text-[#d4ff00]' : 'text-zinc-900 dark:text-zinc-200'}`}>
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Step Indicator */}
                <div className="pt-3 border-t border-zinc-100 dark:border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
                  <span className="flex items-center gap-1 font-bold">
                    {isFinalStage ? (
                      <span className="text-emerald-600 dark:text-[#d4ff00] flex items-center gap-1 font-bold">
                        <Sparkles className="w-3 h-3" />
                        <span>ACTIVE MODEL</span>
                      </span>
                    ) : (
                      <span>PIPELINE STEP {stg.id}/04</span>
                    )}
                  </span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
