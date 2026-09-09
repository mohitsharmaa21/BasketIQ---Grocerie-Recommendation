import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DataStory } from './components/DataStory';
import { RecommenderSection } from './components/Recommender/RecommenderSection';
import { HowItWorksEditorial } from './components/HowItWorksEditorial';
import { AlgorithmComparison } from './components/AlgorithmComparison';
import { MetricDeepDive } from './components/MetricDeepDive';
import { ArchitectureFlow } from './components/ArchitectureFlow';
import { FinalCTA } from './components/FinalCTA';
import { FooterEditorial } from './components/FooterEditorial';
import { AtmosphericBackground } from './components/AtmosphericBackground';
import { apiService } from './services/api';
import { HealthResponse, ProductItem, BenchmarkRow } from './types';

const DEFAULT_BENCHMARKS: BenchmarkRow[] = [
  { metric: "Frequent Itemsets Found", apriori: "1,001", fp_growth: "1,001", variance: "0.00% (Identical Quality)" },
  { metric: "Final Association Rules", apriori: "261", fp_growth: "261", variance: "0.00% (Identical Quality)" },
  { metric: "Minimum Support Threshold", apriori: "0.50% (0.005)", fp_growth: "0.50% (0.005)", variance: "Configured Baseline" },
  { metric: "Minimum Confidence Threshold", apriori: "30.00% (0.30)", fp_growth: "30.00% (0.30)", variance: "Configured Baseline" },
  { metric: "Minimum Lift Threshold", apriori: "2.00x", fp_growth: "2.00x", variance: "Configured Baseline" },
  { metric: "Average Rule Support", apriori: "0.8019%", fp_growth: "0.8019%", variance: "Exact Match" },
  { metric: "Average Rule Confidence", apriori: "45.46%", fp_growth: "45.46%", variance: "Exact Match" },
  { metric: "Average Rule Lift", apriori: "2.57x", fp_growth: "2.57x", variance: "Exact Match" },
  { metric: "Computational Strategy", apriori: "Breadth-first candidate generation & repeated dataset scans", fp_growth: "Divide-and-conquer compressed FP-Tree with zero candidate generation", variance: "FP-Growth requires significantly fewer database passes" }
];

export const App: React.FC = () => {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [benchmarks, setBenchmarks] = useState<BenchmarkRow[]>(DEFAULT_BENCHMARKS);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('basketiq_theme');
    return saved !== 'light';
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('basketiq_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('basketiq_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  useEffect(() => {
    let isMounted = true;

    async function initialize() {
      try {
        const [healthRes, productsRes, statsRes] = await Promise.allSettled([
          apiService.getHealth(),
          apiService.getProducts(),
          apiService.getModelStats(),
        ]);

        if (isMounted) {
          if (healthRes.status === 'fulfilled') setHealth(healthRes.value);
          if (productsRes.status === 'fulfilled') setProducts(productsRes.value.products);
          if (statsRes.status === 'fulfilled' && statsRes.value.apriori_vs_fpgrowth) {
            setBenchmarks(statsRes.value.apriori_vs_fpgrowth);
          }
        }
      } catch (err) {
        console.warn('Initial data load notice:', err);
      }
    }

    initialize();
    return () => {
      isMounted = false;
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] dark:bg-[#08080a] text-zinc-900 dark:text-zinc-100 flex flex-col justify-between selection:bg-emerald-500/20 selection:text-emerald-700 dark:selection:bg-[#d4ff00]/25 dark:selection:text-[#d4ff00] transition-colors duration-300 relative">
      {/* Dim, Non-distracting Atmospheric Background */}
      <AtmosphericBackground isDarkMode={isDarkMode} />

      {/* Floating Apple-Style Navbar with Theme Toggle */}
      <Navbar
        health={health}
        onTryRecommender={() => scrollToSection('recommender')}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />

      {/* Main Experience Stream */}
      <main className="flex-1">
        {/* 1. Cinematic Hero */}
        <Hero
          onBuildBasket={() => scrollToSection('recommender')}
          onExploreModel={() => scrollToSection('how-it-works')}
          isDarkMode={isDarkMode}
        />

        {/* 2. Editorial Data Story (9,835 -> 169 -> 1,001 -> 261) */}
        <DataStory />

        {/* 3. Centerpiece Recommender Workstation */}
        <RecommenderSection
          products={products}
          defaultBasket={['whole milk', 'yogurt']}
        />

        {/* 4. 5-Stage Algorithmic Pipeline */}
        <HowItWorksEditorial />

        {/* 5. Apriori vs FP-Growth Dual-Path Benchmark */}
        <AlgorithmComparison
          benchmarks={benchmarks}
        />

        {/* 6. Metric Foundations Deep Dive */}
        <MetricDeepDive />

        {/* 7. End-to-End System MLOps Architecture */}
        <ArchitectureFlow />

        {/* 8. Final Call to Action */}
        <FinalCTA
          onLaunchRecommender={() => scrollToSection('recommender')}
        />
      </main>

      {/* 9. Luxury Editorial Footer */}
      <FooterEditorial />
    </div>
  );
};

export default App;
