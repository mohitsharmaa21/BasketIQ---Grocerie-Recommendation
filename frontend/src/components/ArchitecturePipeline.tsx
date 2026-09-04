import React from 'react';
import { Database, Binary, GitFork, CheckCheck, Cpu, Cloud, Server, Monitor, ArrowDown, ShieldCheck } from 'lucide-react';

export const ArchitecturePipeline: React.FC = () => {
  const nodes = [
    {
      title: 'Grocery Transactions',
      subtitle: '9,835 point-of-sale receipt rows',
      icon: Database,
      category: 'Data Layer',
      badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20'
    },
    {
      title: 'Data Preparation',
      subtitle: 'One-hot encoding & vocabulary normalization',
      icon: Binary,
      category: 'ETL Pipeline',
      badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/20'
    },
    {
      title: 'FP-Growth Algorithm',
      subtitle: 'Frequent pattern tree compression',
      icon: GitFork,
      category: 'Mining Engine',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
    },
    {
      title: '1,001 Frequent Itemsets',
      subtitle: 'Mined above min_support = 0.005 (0.50%)',
      icon: CheckCheck,
      category: 'Pattern Discovery',
      badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'
    },
    {
      title: 'Association Rule Generation',
      subtitle: 'Confidence ≥ 30% & Lift ≥ 2.00x',
      icon: Cpu,
      category: 'Model Evaluation',
      badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20'
    },
    {
      title: '261 Final Deployed Rules',
      subtitle: 'Clean, verified rules without noise',
      icon: ShieldCheck,
      category: 'Serialized Model',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
    },
    {
      title: 'MLflow & Databricks',
      subtitle: 'Model registry & managed serving endpoint',
      icon: Cloud,
      category: 'MLOps & Serving',
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20'
    },
    {
      title: 'FastAPI Backend API',
      subtitle: 'Input validation, token shielding & caching',
      icon: Server,
      category: 'API Gateway',
      badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20'
    },
    {
      title: 'BasketIQ Web Application',
      subtitle: 'React + TypeScript + Tailwind UI',
      icon: Monitor,
      category: 'User Interface',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
    },
  ];

  return (
    <section id="architecture" className="py-20 md:py-28 relative border-t border-white/5 bg-zinc-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <Cloud className="w-3.5 h-3.5" />
            <span>End-to-End MLOps Pipeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            System Architecture
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            From raw transaction ingestion to low-latency Databricks serving and secure frontend delivery.
          </p>
        </div>

        {/* 9-Stage Visual Vertical Flow */}
        <div className="max-w-3xl mx-auto space-y-3">
          {nodes.map((node, idx) => {
            const IconComponent = node.icon;
            return (
              <React.Fragment key={node.title}>
                <div className="rounded-xl glass-panel p-4 flex items-center justify-between border border-white/10 hover:border-emerald-500/30 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-colors shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white tracking-tight">{node.title}</h4>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${node.badgeColor}`}>
                          {node.category}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-0.5">{node.subtitle}</p>
                    </div>
                  </div>

                  <span className="text-xs font-mono font-bold text-zinc-600 group-hover:text-emerald-400 transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                {idx < nodes.length - 1 && (
                  <div className="flex justify-center my-0.5 text-zinc-600">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
};
