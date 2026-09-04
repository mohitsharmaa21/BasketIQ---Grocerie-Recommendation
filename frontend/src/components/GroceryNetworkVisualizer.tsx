import React, { useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface Node {
  id: string;
  name: string;
  x: number;
  y: number;
  category: string;
  radius: number;
  color: string;
}

interface Link {
  source: string;
  target: string;
  lift: number;
  confidence: number;
}

export const GroceryNetworkVisualizer: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeNode, setActiveNode] = useState<string | null>('whole milk');

  const nodes: Node[] = [
    { id: 'whole milk', name: 'Whole Milk', x: 260, y: 170, category: 'Dairy', radius: 24, color: '#10b981' },
    { id: 'yogurt', name: 'Yogurt', x: 140, y: 110, category: 'Dairy', radius: 19, color: '#34d399' },
    { id: 'other vegetables', name: 'Other Vegetables', x: 380, y: 130, category: 'Produce', radius: 23, color: '#6366f1' },
    { id: 'root vegetables', name: 'Root Vegetables', x: 390, y: 270, category: 'Produce', radius: 20, color: '#818cf8' },
    { id: 'tropical fruit', name: 'Tropical Fruit', x: 130, y: 260, category: 'Produce', radius: 18, color: '#a78bfa' },
    { id: 'pip fruit', name: 'Pip Fruit', x: 240, y: 40, category: 'Produce', radius: 16, color: '#38bdf8' },
    { id: 'rolls/buns', name: 'Rolls / Buns', x: 270, y: 310, category: 'Bakery', radius: 20, color: '#f59e0b' },
    { id: 'butter', name: 'Butter', x: 80, y: 180, category: 'Dairy', radius: 15, color: '#fbbf24' },
    { id: 'whipped/sour cream', name: 'Sour Cream', x: 440, y: 200, category: 'Dairy', radius: 16, color: '#ec4899' },
  ];

  const links: Link[] = [
    { source: 'whole milk', target: 'other vegetables', lift: 2.84, confidence: 0.31 },
    { source: 'yogurt', target: 'other vegetables', lift: 2.58, confidence: 0.50 },
    { source: 'yogurt', target: 'whole milk', lift: 2.05, confidence: 0.51 },
    { source: 'root vegetables', target: 'other vegetables', lift: 2.25, confidence: 0.43 },
    { source: 'root vegetables', target: 'whole milk', lift: 2.45, confidence: 0.47 },
    { source: 'tropical fruit', target: 'root vegetables', lift: 3.14, confidence: 0.34 },
    { source: 'tropical fruit', target: 'yogurt', lift: 2.57, confidence: 0.36 },
    { source: 'pip fruit', target: 'tropical fruit', lift: 3.85, confidence: 0.40 },
    { source: 'pip fruit', target: 'other vegetables', lift: 2.32, confidence: 0.45 },
    { source: 'whipped/sour cream', target: 'other vegetables', lift: 2.08, confidence: 0.40 },
    { source: 'butter', target: 'whole milk', lift: 2.50, confidence: 0.64 },
    { source: 'rolls/buns', target: 'other vegetables', lift: 2.59, confidence: 0.50 },
  ];

  const getNode = (id: string) => nodes.find(n => n.id === id);

  const activeLinks = activeNode 
    ? links.filter(l => l.source === activeNode || l.target === activeNode)
    : links;

  return (
    <div ref={containerRef} className="relative w-full h-[400px] sm:h-[440px] flex items-center justify-center select-none overflow-hidden rounded-2xl glass-panel p-4">
      <div className="absolute inset-0 bg-radial-gradient from-emerald-500/10 via-transparent to-transparent pointer-events-none"></div>

      <svg className="w-full h-full max-w-[540px] max-h-[380px]" viewBox="0 0 520 360">
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {links.map((link, idx) => {
          const s = getNode(link.source);
          const t = getNode(link.target);
          if (!s || !t) return null;

          const isConnected = activeNode === link.source || activeNode === link.target;
          const strokeColor = isConnected ? '#34d399' : '#3f3f46';
          const strokeWidth = isConnected ? 2.5 : 1;
          const strokeOpacity = isConnected ? 0.9 : 0.25;

          return (
            <g key={idx}>
              <line
                x1={s.x}
                y1={s.y}
                x2={t.x}
                y2={t.y}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                strokeOpacity={strokeOpacity}
                strokeDasharray={isConnected ? 'none' : '4 4'}
                className="transition-all duration-300"
              />
              {isConnected && (
                <circle r="3" fill="#10b981">
                  <animateMotion
                    path={`M ${s.x} ${s.y} L ${t.x} ${t.y}`}
                    dur={`${Math.max(1.8, 4 - link.lift * 0.4)}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              )}
            </g>
          );
        })}

        {nodes.map(node => {
          const isSelected = activeNode === node.id;
          const isConnected = links.some(
            l => (l.source === activeNode && l.target === node.id) || (l.target === activeNode && l.source === node.id)
          );

          return (
            <g
              key={node.id}
              className="cursor-pointer transition-transform duration-200"
              onMouseEnter={() => setActiveNode(node.id)}
              onClick={() => setActiveNode(node.id)}
            >
              {isSelected && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.radius + 8}
                  fill="none"
                  stroke={node.color}
                  strokeWidth="1.5"
                  strokeOpacity="0.4"
                  className="animate-ping"
                />
              )}

              <circle
                cx={node.x}
                cy={node.y}
                r={node.radius}
                fill="#18181b"
                stroke={isSelected ? '#34d399' : isConnected ? node.color : '#52525b'}
                strokeWidth={isSelected ? 3 : isConnected ? 2 : 1}
                filter={isSelected ? 'url(#glow)' : undefined}
                className="transition-all duration-300"
              />

              <circle
                cx={node.x}
                cy={node.y}
                r={node.radius * 0.35}
                fill={node.color}
                fillOpacity={isSelected ? 1 : 0.7}
              />

              <text
                x={node.x}
                y={node.y + node.radius + 14}
                textAnchor="middle"
                fontSize={isSelected ? '11' : '10'}
                fontWeight={isSelected ? '700' : '500'}
                fill={isSelected ? '#ffffff' : '#a1a1aa'}
                className="pointer-events-none transition-all duration-200"
              >
                {node.name}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:bottom-4 p-3 rounded-xl bg-zinc-900/90 border border-white/10 backdrop-blur-md text-xs shadow-xl max-w-sm">
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-semibold text-white flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            Active Pattern Node
          </span>
          <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-mono">
            {activeLinks.length} Rules Active
          </span>
        </div>
        <p className="text-zinc-300 leading-snug">
          <span className="text-emerald-400 font-semibold">{activeNode ? getNode(activeNode)?.name : 'Select a node'}</span>{' '}
          exhibits strong frequent itemset affinity with{' '}
          <span className="text-zinc-200 font-medium">
            {activeLinks.slice(0, 2).map(l => (l.source === activeNode ? getNode(l.target)?.name : getNode(l.source)?.name)).join(', ')}
          </span>.
        </p>
      </div>

      <div className="absolute top-3 left-4 text-[10px] uppercase font-mono tracking-widest text-zinc-400 flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
        Interactive FP-Tree Subgraph
      </div>
    </div>
  );
};
