import React from 'react';
import { ShoppingBag, Github, Linkedin, Globe } from 'lucide-react';

export const FooterEditorial: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50 dark:bg-[#070709] pt-12 pb-8 text-zinc-500 dark:text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-8 sm:pb-10 border-b border-zinc-200/80 dark:border-white/[0.06] flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-600 dark:text-[#d4ff00] font-bold">
              BASKETIQ // CLOSING NOTES
            </span>
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-zinc-950 dark:text-white leading-tight font-sans">
              Better baskets start with better patterns.
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 dark:bg-[#d4ff00] flex items-center justify-center text-white dark:text-zinc-950 font-black shadow-md shadow-emerald-500/20 dark:shadow-[#d4ff00]/20">
              <ShoppingBag className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-zinc-950 dark:text-white tracking-tight">Basket<span className="text-emerald-600 dark:text-[#d4ff00]">IQ</span></div>
              <div className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">FP-Growth Grocery Intelligence</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-8 border-b border-zinc-200/80 dark:border-white/[0.06]">
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-zinc-900 dark:text-zinc-300 font-bold">Navigation</div>
            <ul className="space-y-2 text-zinc-600 dark:text-zinc-400">
              <li><button onClick={() => scrollTo('hero')} className="hover:text-zinc-950 dark:hover:text-white transition-colors">Overview</button></li>
              <li><button onClick={() => scrollTo('recommender')} className="hover:text-zinc-950 dark:hover:text-white transition-colors">Basket Recommender</button></li>
              <li><button onClick={() => scrollTo('how-it-works')} className="hover:text-zinc-950 dark:hover:text-white transition-colors">Pipeline Flow</button></li>
              <li><button onClick={() => scrollTo('benchmarks')} className="hover:text-zinc-950 dark:hover:text-white transition-colors">Apriori vs FP-Growth</button></li>
              <li><button onClick={() => scrollTo('architecture')} className="hover:text-zinc-950 dark:hover:text-white transition-colors">MLOps Blueprint</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-zinc-900 dark:text-zinc-300 font-bold">Data &amp; Rules</div>
            <ul className="space-y-1.5 text-[11px] font-mono text-zinc-600 dark:text-zinc-400">
              <li>Transactions: <span className="text-zinc-900 dark:text-zinc-200">9,835</span></li>
              <li>Products: <span className="text-zinc-900 dark:text-zinc-200">169 Unique</span></li>
              <li>Frequent Itemsets: <span className="text-zinc-900 dark:text-zinc-200">1,001</span></li>
              <li>Association Rules: <span className="text-zinc-900 dark:text-zinc-200">261 Filtered</span></li>
              <li>Min Support: <span className="text-zinc-900 dark:text-zinc-200">0.50%</span></li>
              <li>Min Confidence: <span className="text-zinc-900 dark:text-zinc-200">30.0%</span></li>
              <li>Min Lift: <span className="text-emerald-600 dark:text-[#d4ff00]">2.00x</span></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-zinc-900 dark:text-zinc-300 font-bold">Technology Stack</div>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2 py-1 rounded-md bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/60 dark:border-white/[0.06] text-zinc-700 dark:text-zinc-300 text-[11px] font-mono">Python 3.14</span>
              <span className="px-2 py-1 rounded-md bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/60 dark:border-white/[0.06] text-emerald-700 dark:text-[#d4ff00] text-[11px] font-mono">FP-Growth</span>
              <span className="px-2 py-1 rounded-md bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/60 dark:border-white/[0.06] text-zinc-700 dark:text-zinc-300 text-[11px] font-mono">MLflow</span>
              <span className="px-2 py-1 rounded-md bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/60 dark:border-white/[0.06] text-zinc-700 dark:text-zinc-300 text-[11px] font-mono">Databricks</span>
              <span className="px-2 py-1 rounded-md bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/60 dark:border-white/[0.06] text-zinc-700 dark:text-zinc-300 text-[11px] font-mono">FastAPI</span>
              <span className="px-2 py-1 rounded-md bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/60 dark:border-white/[0.06] text-zinc-700 dark:text-zinc-300 text-[11px] font-mono">React 18</span>
              <span className="px-2 py-1 rounded-md bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/60 dark:border-white/[0.06] text-zinc-700 dark:text-zinc-300 text-[11px] font-mono">TypeScript</span>
              <span className="px-2 py-1 rounded-md bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/60 dark:border-white/[0.06] text-zinc-700 dark:text-zinc-300 text-[11px] font-mono">Tailwind CSS</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-zinc-900 dark:text-zinc-300 font-bold">Engineering Credit</div>
            <div className="text-sm font-bold text-zinc-950 dark:text-white tracking-tight">
              Built by Mohit Sharma
            </div>
            <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Built as a Machine Learning &amp; Data Mining project.
            </p>
            <div className="flex flex-wrap items-center pt-2">
              <div className="inline-flex flex-wrap items-center rounded-xl bg-white dark:bg-[#0c0c10] border border-zinc-200 dark:border-white/[0.1] shadow-sm divide-x divide-zinc-200 dark:divide-white/[0.08] overflow-hidden">
                {/* LinkedIn */}
                <a
                  href="https://in.linkedin.com/in/mohit-sharma2005"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#0a66c2] dark:hover:text-[#38bdf8] hover:bg-zinc-50 dark:hover:bg-white/[0.04] transition-all group"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#0a66c2] group-hover:scale-110 transition-transform" />
                  <span>LinkedIn</span>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/mohitsharmaa21"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-white/[0.04] transition-all group"
                  title="GitHub Profile"
                >
                  <Github className="w-3.5 h-3.5 text-zinc-800 dark:text-zinc-200 group-hover:scale-110 transition-transform" />
                  <span>GitHub</span>
                </a>

                {/* Kaggle */}
                <a
                  href="https://www.kaggle.com/mohitsharma7231"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#20BEFF] dark:hover:text-[#20BEFF] hover:bg-zinc-50 dark:hover:bg-white/[0.04] transition-all group"
                  title="Kaggle Profile"
                >
                  <svg className="w-3.5 h-3.5 fill-[#20BEFF] group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.181c0 .205-.092.341-.281.341H5.167c-.187 0-.281-.136-.281-.341V.341C4.886.136 4.98 0 5.167 0h2.839c.189 0 .281.136.281.341v14.472l6.233-6.425c.141-.164.305-.247.492-.247h3.326c.164 0 .259.05.281.141.022.115-.022.217-.141.306l-6.912 7.03 7.053 7.935c.119.117.163.22.141.306z" />
                  </svg>
                  <span>Kaggle</span>
                </a>

                {/* Portfolio */}
                <a
                  href="https://mohitsharmaa21.github.io/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-[#d4ff00] hover:bg-zinc-50 dark:hover:bg-white/[0.04] transition-all group"
                  title="Portfolio Website"
                >
                  <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-[#d4ff00] group-hover:scale-110 transition-transform" />
                  <span>Portfolio</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">
          <div>
            &copy; {new Date().getFullYear()} BasketIQ. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
