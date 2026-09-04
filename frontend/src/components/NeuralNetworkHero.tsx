import React, { useState } from 'react';
import { Activity } from 'lucide-react';

interface NodeData {
  id: string;
  label: string;
  x: number;
  y: number;
  r: number;
  category: string;
  isCore?: boolean;
}

interface EdgeData {
  source: string;
  target: string;
  lift: number;
  confidence: number;
  ruleId: number;
}

interface NeuralNetworkHeroProps {
  isDarkMode?: boolean;
}

export const NeuralNetworkHero: React.FC<NeuralNetworkHeroProps> = ({ isDarkMode = true }) => {
  const [activeNode, setActiveNode] = useState<string>('whole milk');
  const [hoveredEdge, setHoveredEdge] = useState<EdgeData | null>(null);

  const nodes: NodeData[] = [
    { id: 'whole milk', label: 'Whole Milk', x: 350, y: 210, r: 30, category: 'Dairy', isCore: true },
    { id: 'other vegetables', label: 'Other Vegetables', x: 530, y: 150, r: 28, category: 'Produce', isCore: true },
    { id: 'yogurt', label: 'Yogurt', x: 200, y: 130, r: 24, category: 'Dairy' },
    { id: 'root vegetables', label: 'Root Vegetables', x: 520, y: 310, r: 24, category: 'Produce' },
    { id: 'tropical fruit', label: 'Tropical Fruit', x: 190, y: 310, r: 23, category: 'Produce' },
    { id: 'pip fruit', label: 'Pip Fruit', x: 340, y: 65, r: 21, category: 'Produce' },
    { id: 'rolls/buns', label: 'Rolls / Buns', x: 360, y: 355, r: 23, category: 'Bakery' },
    { id: 'butter', label: 'Butter', x: 100, y: 220, r: 19, category: 'Dairy' },
    { id: 'whipped/sour cream', label: 'Sour Cream', x: 610, y: 230, r: 19, category: 'Dairy' },
    { id: 'citrus fruit', label: 'Citrus Fruit', x: 470, y: 70, r: 20, category: 'Produce' },
  ];

  const edges: EdgeData[] = [
    { source: 'whole milk', target: 'other vegetables', lift: 2.84, confidence: 30.98, ruleId: 62 },
    { source: 'yogurt', target: 'other vegetables', lift: 2.58, confidence: 50.00, ruleId: 100 },
    { source: 'yogurt', target: 'whole milk', lift: 2.05, confidence: 51.29, ruleId: 261 },
    { source: 'root vegetables', target: 'other vegetables', lift: 2.25, confidence: 43.47, ruleId: 173 },
    { source: 'root vegetables', target: 'whole milk', lift: 2.45, confidence: 47.40, ruleId: 122 },
    { source: 'tropical fruit', target: 'root vegetables', lift: 3.14, confidence: 34.28, ruleId: 33 },
    { source: 'tropical fruit', target: 'yogurt', lift: 2.57, confidence: 35.82, ruleId: 103 },
    { source: 'pip fruit', target: 'tropical fruit', lift: 3.85, confidence: 40.44, ruleId: 8 },
    { source: 'pip fruit', target: 'other vegetables', lift: 2.32, confidence: 44.93, ruleId: 155 },
    { source: 'citrus fruit', target: 'root vegetables', lift: 3.30, confidence: 35.92, ruleId: 21 },
    { source: 'citrus fruit', target: 'other vegetables', lift: 2.21, confidence: 42.67, ruleId: 186 },
    { source: 'whipped/sour cream', target: 'other vegetables', lift: 2.08, confidence: 40.28, ruleId: 242 },
    { source: 'butter', target: 'whole milk', lift: 2.50, confidence: 63.89, ruleId: 113 },
    { source: 'rolls/buns', target: 'other vegetables', lift: 2.59, confidence: 50.21, ruleId: 99 },
  ];

  const getNode = (id: string) => nodes.find(n => n.id === id);

  const activeConnectedEdges = edges.filter(
    e => e.source === activeNode || e.target === activeNode
  );

  const activeConnectedNodeIds = new Set<string>();
  activeConnectedNodeIds.add(activeNode);
  activeConnectedEdges.forEach(e => {
    activeConnectedNodeIds.add(e.source);
    activeConnectedNodeIds.add(e.target);
  });

  const selectedNodeObj = getNode(activeNode);

  // Dynamic Theme Colors
  const accentColor = isDarkMode ? '#d4ff00' : '#059669';
  const inactiveEdgeColor = isDarkMode ? '#27272a' : '#cbd5e1';
  const activeEdgeColor = isDarkMode ? '#d4ff00' : '#059669';
  const inactiveNodeTextColor = isDarkMode ? '#71717a' : '#64748b';

  return (
    <div className="relative w-full h-[380px] sm:h-[450px] lg:h-[480px] rounded-3xl surface-card p-4 sm:p-6 overflow-hidden border border-zinc-200 dark:border-white/[0.08] shadow-2xl select-none group/canvas">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none"></div>

      {/* Ambient Lighting Gradients */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-emerald-500/10 dark:bg-[#d4ff00]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header Info */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400 pb-2 border-b border-zinc-200 dark:border-white/[0.06]">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-[#d4ff00] animate-pulse"></span>
          <span className="text-zinc-700 dark:text-zinc-300 font-semibold tracking-wider uppercase">FP-Tree Subgraph Explorer</span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-zinc-500 dark:text-zinc-400">
          <span>NODES: 10</span>
          <span>&bull;</span>
          <span>ACTIVE RULES: {activeConnectedEdges.length}</span>
          <span>&bull;</span>
          <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">HOVER TO ISOLATE</span>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative w-full h-full flex items-center justify-center">
        <svg className="w-full h-full max-w-[680px] max-h-[400px]" viewBox="0 0 700 420">
          <defs>
            <filter id="hero-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {edges.map((edge, i) => {
            const s = getNode(edge.source);
            const t = getNode(edge.target);
            if (!s || !t) return null;

            const isDirectlyConnected = edge.source === activeNode || edge.target === activeNode;
            const strokeColor = isDirectlyConnected ? activeEdgeColor : inactiveEdgeColor;
            const strokeOpacity = isDirectlyConnected ? 0.95 : isDarkMode ? 0.25 : 0.45;
            const strokeWidth = isDirectlyConnected ? 2.5 : 1;

            return (
              <g
                key={i}
                className="cursor-pointer transition-all duration-300"
                onMouseEnter={() => setHoveredEdge(edge)}
                onMouseLeave={() => setHoveredEdge(null)}
              >
                <line
                  x1={s.x}
                  y1={s.y}
                  x2={t.x}
                  y2={t.y}
                  stroke={strokeColor}
                  strokeOpacity={strokeOpacity}
                  strokeWidth={strokeWidth}
                  strokeDasharray={isDirectlyConnected ? 'none' : '3 3'}
                  className="transition-all duration-300"
                />

                {isDirectlyConnected && (
                  <circle r="3.5" fill={accentColor} filter="url(#hero-glow)">
                    <animateMotion
                      path={`M ${s.x} ${s.y} L ${t.x} ${t.y}`}
                      dur={`${Math.max(1.6, 4.5 - edge.lift * 0.6)}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
              </g>
            );
          })}

          {nodes.map(node => {
            const isSelected = activeNode === node.id;
            const isConnected = activeConnectedNodeIds.has(node.id);

            const fillBg = isDarkMode
              ? isSelected ? '#1c1c24' : isConnected ? '#141419' : '#0e0e12'
              : isSelected ? '#ecfdf5' : isConnected ? '#f8fafc' : '#ffffff';

            const strokeOutline = isDarkMode
              ? isSelected ? '#d4ff00' : isConnected ? 'rgba(212, 255, 0, 0.4)' : '#27272a'
              : isSelected ? '#059669' : isConnected ? 'rgba(5, 150, 105, 0.5)' : '#e2e8f0';

            const coreDot = isDarkMode
              ? isSelected ? '#d4ff00' : isConnected ? '#a3e635' : '#71717a'
              : isSelected ? '#059669' : isConnected ? '#10b981' : '#94a3b8';

            return (
              <g
                key={node.id}
                className="cursor-pointer transition-all duration-300"
                onMouseEnter={() => setActiveNode(node.id)}
                onClick={() => setActiveNode(node.id)}
              >
                {isSelected && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.r + 10}
                    fill="none"
                    stroke={accentColor}
                    strokeWidth="1.5"
                    strokeOpacity="0.4"
                    strokeDasharray="4 2"
                    className="animate-spin"
                    style={{ animationDuration: '10s' }}
                  />
                )}

                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r}
                  fill={fillBg}
                  stroke={strokeOutline}
                  strokeWidth={isSelected ? 2.5 : isConnected ? 1.5 : 1}
                  filter={isSelected && isDarkMode ? 'url(#hero-glow)' : undefined}
                  className="transition-all duration-200"
                />

                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.isCore ? 7 : 4.5}
                  fill={coreDot}
                  className="transition-colors duration-200"
                />

                <text
                  x={node.x}
                  y={node.y + node.r + 14}
                  textAnchor="middle"
                  fontSize={isSelected ? '11' : '10'}
                  fontWeight={isSelected ? '700' : isConnected ? '600' : '500'}
                  fill={isSelected ? (isDarkMode ? '#ffffff' : '#0f172a') : isConnected ? (isDarkMode ? '#e4e4e7' : '#1e293b') : inactiveNodeTextColor}
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="-0.01em"
                  className="pointer-events-none transition-all duration-200"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Floating Tactical Metric Card */}
      <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:w-80 rounded-xl bg-white/95 dark:bg-[#0e0e12]/95 border border-zinc-200 dark:border-white/[0.1] backdrop-blur-2xl p-3.5 shadow-2xl z-20">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 font-bold">
            <Activity className="w-3 h-3 text-emerald-600 dark:text-[#d4ff00]" />
            Node Affinity Lens
          </span>
          <span className="text-[10px] font-mono text-emerald-600 dark:text-[#d4ff00] font-bold">
            {activeConnectedEdges.length} Associated Paths
          </span>
        </div>

        <div className="text-sm font-bold text-zinc-900 dark:text-white tracking-tight capitalize mb-1">
          {selectedNodeObj?.label}
        </div>

        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-snug">
          Strongest rule in cluster triggers{' '}
          <span className="text-zinc-900 dark:text-zinc-200 font-semibold">
            {activeConnectedEdges[0]
              ? (activeConnectedEdges[0].source === activeNode
                  ? getNode(activeConnectedEdges[0].target)?.label
                  : getNode(activeConnectedEdges[0].source)?.label)
              : 'adjacent staples'}
          </span>{' '}
          with{' '}
          <span className="text-emerald-600 dark:text-[#d4ff00] font-mono font-bold">
            {activeConnectedEdges[0] ? `${activeConnectedEdges[0].lift.toFixed(2)}x` : '2.0x+'}
          </span>{' '}
          lift.
        </p>
      </div>

      {/* Hovered Edge Inspector */}
      {hoveredEdge && (
        <div className="absolute top-12 right-6 rounded-lg bg-white/95 dark:bg-zinc-950/90 border border-emerald-500/40 dark:border-[#d4ff00]/40 p-2.5 text-xs font-mono text-zinc-800 dark:text-zinc-200 shadow-xl z-30">
          <div className="text-[10px] text-zinc-500 mb-0.5">RULE #{hoveredEdge.ruleId}</div>
          <div className="font-bold text-zinc-950 dark:text-white capitalize">{hoveredEdge.source} &rarr; {hoveredEdge.target}</div>
          <div className="flex items-center gap-3 mt-1 text-[11px]">
            <span className="text-emerald-600 dark:text-[#d4ff00] font-bold">Lift: {hoveredEdge.lift.toFixed(2)}x</span>
            <span className="text-sky-600 dark:text-sky-400">Conf: {hoveredEdge.confidence.toFixed(1)}%</span>
          </div>
        </div>
      )}
    </div>
  );
};
