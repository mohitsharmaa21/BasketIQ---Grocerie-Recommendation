import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Activity, Layers } from 'lucide-react';

interface IntelligenceCoreProps {
  basketItems: string[];
  stageText?: string;
  isDarkMode?: boolean;
}

export const IntelligenceCore: React.FC<IntelligenceCoreProps> = ({
  basketItems,
  stageText,
}) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    'Mapping basket antecedent items...',
    'Traversing FP-Tree association patterns...',
    'Filtering high-lift co-purchase relationships...',
    'Finalizing recommended product rankings...',
  ];

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStep(1), 350);
    const timer2 = setTimeout(() => setCurrentStep(2), 750);
    const timer3 = setTimeout(() => setCurrentStep(3), 1150);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  // Display at most 4 items as primary input nodes around the orb
  const activeBasketSlice = basketItems.slice(0, 4);

  return (
    <div className="relative w-full max-w-4xl mx-auto py-12 px-4 flex flex-col items-center justify-center overflow-hidden">
      {/* Background Soft Atmospheric Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] bg-emerald-500/10 dark:bg-[#d4ff00]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Central Visual Cluster */}
      <div className="relative w-full max-w-lg h-72 flex items-center justify-center">
        {/* SVG Tracer Association Paths */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
          viewBox="0 0 500 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="coreBeamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#d4ff00" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.3" />
            </linearGradient>
            <filter id="coreGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="glow" />
              <feComposite in="SourceGraphic" in2="glow" operator="over" />
            </filter>
          </defs>

          {/* Tracer Lines connecting Left items to Center (250, 140) */}
          <path
            d="M 80 70 C 160 70, 180 140, 250 140"
            stroke="url(#coreBeamGrad)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            className="animate-pulse"
          />
          <path
            d="M 80 210 C 160 210, 180 140, 250 140"
            stroke="url(#coreBeamGrad)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            className="animate-pulse"
          />

          {/* Tracer Lines connecting Right items to Center */}
          <path
            d="M 420 70 C 340 70, 320 140, 250 140"
            stroke="url(#coreBeamGrad)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            className="animate-pulse"
          />
          <path
            d="M 420 210 C 340 210, 320 140, 250 140"
            stroke="url(#coreBeamGrad)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            className="animate-pulse"
          />

          {/* Subtle Outer Orbital Rings */}
          <circle
            cx="250"
            cy="140"
            r="88"
            stroke="rgba(212, 255, 0, 0.2)"
            strokeWidth="1"
            strokeDasharray="3 6"
            className="origin-[250px_140px] animate-[spin_12s_linear_infinite]"
          />
          <circle
            cx="250"
            cy="140"
            r="60"
            stroke="rgba(16, 185, 129, 0.25)"
            strokeWidth="1"
            strokeDasharray="8 6"
            className="origin-[250px_140px] animate-[spin_8s_linear_infinite_reverse]"
          />
        </svg>

        {/* Left Side: Basket Input Nodes */}
        <div className="absolute left-2 sm:left-6 flex flex-col gap-6 z-20">
          {activeBasketSlice.slice(0, 2).map((item, idx) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.3 }}
              className="px-3 py-1.5 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-emerald-500/30 dark:border-[#d4ff00]/40 backdrop-blur-md shadow-lg flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-[#d4ff00] animate-ping" />
              <span className="text-xs font-bold text-zinc-900 dark:text-white capitalize font-sans">
                {item}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Center: Glowing Organic Sphere Core (Inspired by Sphere AI Interaction) */}
        <div className="relative flex items-center justify-center z-20">
          {/* Outer Breathing Energy Halo */}
          <motion.div
            animate={{
              scale: [1, 1.14, 1],
              opacity: [0.6, 0.9, 0.6],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute w-36 h-36 rounded-full bg-gradient-to-tr from-emerald-500/30 via-[#d4ff00]/25 to-teal-400/20 blur-xl pointer-events-none"
          />

          {/* Secondary Organic Fluid Shell */}
          <motion.div
            animate={{
              rotate: [0, 180, 360],
              scale: [1.02, 0.96, 1.02],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="w-28 h-28 rounded-full border border-emerald-400/40 dark:border-[#d4ff00]/40 p-1 flex items-center justify-center shadow-inner"
          >
            {/* Inner Glowing Core Sphere */}
            <motion.div
              animate={{
                scale: [0.95, 1.05, 0.95],
                boxShadow: [
                  '0 0 25px rgba(212, 255, 0, 0.25)',
                  '0 0 45px rgba(16, 185, 129, 0.45)',
                  '0 0 25px rgba(212, 255, 0, 0.25)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 via-teal-600 to-[#d4ff00] dark:from-[#d4ff00] dark:via-emerald-500 dark:to-zinc-950 flex flex-col items-center justify-center text-white dark:text-zinc-950 shadow-2xl relative overflow-hidden"
            >
              {/* Internal Shimmer Glint */}
              <span className="absolute inset-0 bg-gradient-to-tr from-white/30 via-transparent to-black/20 pointer-events-none" />
              <Activity className="w-6 h-6 stroke-[2.5] relative z-10 animate-pulse text-zinc-950 dark:text-zinc-950" />
              <span className="text-[8px] font-mono font-black uppercase tracking-wider relative z-10 text-zinc-950">
                FP-Tree
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Side: Candidate Discovery Nodes */}
        <div className="absolute right-2 sm:right-6 flex flex-col gap-6 z-20">
          {(activeBasketSlice.length > 2 ? activeBasketSlice.slice(2, 4) : ['co-purchases', 'associations']).map(
            (label, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + idx * 0.1, duration: 0.3 }}
                className="px-3 py-1.5 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-emerald-500/30 dark:border-[#d4ff00]/40 backdrop-blur-md shadow-lg flex items-center gap-2"
              >
                <span className="text-xs font-bold text-zinc-900 dark:text-white capitalize font-sans">
                  {label}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-[#d4ff00] animate-ping" />
              </motion.div>
            )
          )}
        </div>
      </div>

      {/* Dynamic Status Display & Telemetry Indicator */}
      <div className="text-center space-y-2 mt-4 relative z-20 max-w-md">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-[#d4ff00]/10 border border-emerald-200 dark:border-[#d4ff00]/25 text-emerald-700 dark:text-[#d4ff00] text-[10px] font-mono uppercase tracking-widest font-bold shadow-sm">
          <Sparkles className="w-3 h-3" />
          <span>Association Intelligence Core</span>
        </div>

        <h3 className="text-lg sm:text-xl font-black text-zinc-950 dark:text-white tracking-tight">
          {stageText || steps[currentStep]}
        </h3>

        <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono flex items-center justify-center gap-2">
          <Layers className="w-3.5 h-3.5 text-emerald-600 dark:text-[#d4ff00]" />
          <span>Mining 9,835 receipts • 261 deployed association rules</span>
        </p>
      </div>
    </div>
  );
};
