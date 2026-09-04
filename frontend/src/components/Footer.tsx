import React from 'react';
import { ShoppingBag, Github, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-white/10 bg-zinc-950 pt-16 pb-12 text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-zinc-950 font-bold">
                <ShoppingBag className="w-4 h-4 text-zinc-950 stroke-[2.5]" />
              </div>
              <span className="font-bold text-base text-white tracking-tight">Basket<span className="text-emerald-400">IQ</span></span>
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed">
              FP-Growth Grocery Intelligence platform for high-confidence market basket analysis and real-time product recommendations.
            </p>
            <div className="text-[11px] text-zinc-500 pt-1">
              Built as a Machine Learning &amp; Data Mining project.
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-200">Project Navigation</h4>
            <ul className="space-y-2">
              <li><button onClick={() => scrollTo('recommender')} className="hover:text-emerald-400 transition-colors">Grocery Recommender</button></li>
              <li><button onClick={() => scrollTo('how-it-works')} className="hover:text-emerald-400 transition-colors">How It Works</button></li>
              <li><button onClick={() => scrollTo('insights')} className="hover:text-emerald-400 transition-colors">Model Insights</button></li>
              <li><button onClick={() => scrollTo('benchmarks')} className="hover:text-emerald-400 transition-colors">Apriori vs FP-Growth</button></li>
              <li><button onClick={() => scrollTo('architecture')} className="hover:text-emerald-400 transition-colors">System Architecture</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-200">Technology Stack</h4>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <span className="px-2 py-1 rounded bg-zinc-900 border border-white/5 text-zinc-300">Python 3.14</span>
              <span className="px-2 py-1 rounded bg-zinc-900 border border-white/5 text-emerald-400">FP-Growth</span>
              <span className="px-2 py-1 rounded bg-zinc-900 border border-white/5 text-zinc-300">MLflow</span>
              <span className="px-2 py-1 rounded bg-zinc-900 border border-white/5 text-indigo-400">Databricks</span>
              <span className="px-2 py-1 rounded bg-zinc-900 border border-white/5 text-zinc-300">FastAPI</span>
              <span className="px-2 py-1 rounded bg-zinc-900 border border-white/5 text-sky-400">React + TS</span>
              <span className="px-2 py-1 rounded bg-zinc-900 border border-white/5 text-teal-400">Tailwind CSS</span>
              <span className="px-2 py-1 rounded bg-zinc-900 border border-white/5 text-zinc-300">Vite</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-200">Developer</h4>
            <div className="text-zinc-300 font-semibold text-sm">
              Built by Mohit Sharma
            </div>
            <p className="text-[11px] text-zinc-500">
              Full-Stack &amp; Machine Learning Engineer specializing in data mining and predictive systems.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/mohitsharmaa21"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-white/5"
                title="GitHub Profile (mohitsharmaa21)"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://in.linkedin.com/in/mohit-sharma2005"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-sky-400 transition-colors border border-white/5"
                title="LinkedIn Profile (Mohit Sharma)"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500">
          <div>
            &copy; {new Date().getFullYear()} BasketIQ. All 261 FP-Growth association rules verified against 9,835 supermarket transactions.
          </div>
          <div className="flex items-center gap-2">
            <span>Powered by FP-Growth Association Rule Mining</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
