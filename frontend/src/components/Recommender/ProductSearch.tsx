import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, X, Plus, Check, Sparkles, Filter } from 'lucide-react';
import { ProductItem } from '../../types';

interface ProductSearchProps {
  products: ProductItem[];
  selectedItems: string[];
  onAddItem: (item: string) => void;
  onToggleItem: (item: string) => void;
}

export const ProductSearch: React.FC<ProductSearchProps> = ({
  products,
  selectedItems,
  onToggleItem,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const inputRef = useRef<HTMLInputElement>(null);

  // Group categories with item counts
  const categoriesWithCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach(p => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    const list = Object.keys(counts).sort().map(cat => ({
      name: cat,
      count: counts[cat],
    }));

    return [{ name: 'All', count: products.length }, ...list];
  }, [products]);

  // Filter products by selected category and search query
  const displayedProducts = useMemo(() => {
    let list = products;
    if (selectedCategory !== 'All') {
      list = list.filter(p => p.category === selectedCategory);
    }
    if (query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(p => p.name.toLowerCase().includes(q));
    }
    return list;
  }, [products, selectedCategory, query]);

  // Keyboard shortcuts: "/" to focus, "Escape" to clear & blur
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === 'Escape' && document.activeElement === inputRef.current) {
        setQuery('');
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  return (
    <div className="space-y-4">
      {/* Search Input Bar */}
      <div className="relative">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-4 h-4 text-zinc-400 dark:text-zinc-500 pointer-events-none transition-colors" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search 169 grocery products or select by category below..."
            className="w-full pl-11 pr-14 py-3 rounded-xl bg-white dark:bg-[#09090c] border border-zinc-200 dark:border-white/[0.08] text-zinc-950 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 text-sm font-medium focus:outline-none focus:border-emerald-500 dark:focus:border-[#d4ff00]/70 focus:ring-2 focus:ring-emerald-500/15 dark:focus:ring-[#d4ff00]/20 transition-all font-sans shadow-sm dark:shadow-none"
            aria-label="Search products"
          />

          <div className="absolute right-3 flex items-center gap-1.5">
            {query ? (
              <button
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                className="p-1 rounded-md text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-white transition-colors"
                title="Clear input (Esc)"
                aria-label="Clear search input"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <span className="hidden sm:inline-flex text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-white/[0.06] text-zinc-400 dark:text-zinc-500">
                /
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Aisle Category Filter Tabs with Item Count */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
        {categoriesWithCounts.map(cat => {
          const isSelected = selectedCategory === cat.name;
          return (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all text-[11px] flex items-center gap-1.5 select-none ${
                isSelected
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 font-bold shadow-sm scale-[1.02]'
                  : 'bg-zinc-100 text-zinc-600 hover:text-zinc-900 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:text-white border border-zinc-200/80 dark:border-white/[0.06]'
              }`}
            >
              <span>{cat.name}</span>
              <span
                className={`text-[9px] font-mono px-1 py-0.2 rounded ${
                  isSelected
                    ? 'bg-white/20 text-white dark:bg-zinc-900/20 dark:text-zinc-950'
                    : 'bg-zinc-200/70 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Helpful Guidance Tip Line */}
      <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-500/10 dark:bg-[#d4ff00]/10 border border-emerald-500/20 dark:border-[#d4ff00]/25 text-xs text-emerald-800 dark:text-[#d4ff00]">
        <div className="flex items-center gap-1.5 font-medium">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>Add 2–3 products for best product recommendations</span>
        </div>
        <span className="text-[10px] font-mono uppercase font-bold tracking-wider shrink-0 ml-2">
          {selectedItems.length === 0
            ? '0 in basket'
            : selectedItems.length === 1
            ? '1 in basket'
            : `✓ ${selectedItems.length} in basket`}
        </span>
      </div>

      {/* Category Items Toggle List (Scrollable Shelf) */}
      <div className="space-y-2 pt-1">
        <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 px-1 font-mono">
          <span className="flex items-center gap-1.5">
            <Filter className="w-3 h-3 text-emerald-600 dark:text-[#d4ff00]" />
            <strong className="text-zinc-800 dark:text-zinc-200">{selectedCategory}</strong>
            <span>({displayedProducts.length} items)</span>
          </span>
          <span className="text-[10px] text-zinc-400 dark:text-zinc-500">Tap product to toggle</span>
        </div>

        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-64 sm:max-h-72 overflow-y-auto pr-1">
            {displayedProducts.map(prod => {
              const isSelected = selectedItems.includes(prod.name);

              return (
                <button
                  key={prod.id}
                  onClick={() => onToggleItem(prod.name)}
                  className={`p-2.5 rounded-xl text-left transition-all border flex items-center justify-between gap-2 group text-xs select-none active:scale-[0.98] ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 dark:bg-[#d4ff00]/15 dark:border-[#d4ff00] dark:text-[#d4ff00] font-bold shadow-sm'
                      : 'bg-white hover:bg-zinc-50 text-zinc-700 hover:text-zinc-950 border-zinc-200/90 dark:bg-zinc-900/80 dark:hover:bg-zinc-800/90 dark:text-zinc-300 dark:hover:text-white dark:border-white/[0.08]'
                  }`}
                >
                  <span className="capitalize truncate font-medium">{prod.name}</span>

                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-transform ${
                      isSelected
                        ? 'bg-emerald-600 text-white dark:bg-[#d4ff00] dark:text-zinc-950 scale-105'
                        : 'bg-zinc-100 text-zinc-400 group-hover:text-zinc-700 group-hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-500 dark:group-hover:text-white dark:group-hover:bg-zinc-700'
                    }`}
                  >
                    {isSelected ? (
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="py-10 text-center rounded-2xl bg-zinc-50 dark:bg-black/20 border border-dashed border-zinc-200 dark:border-white/[0.08] p-4">
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
              No products found matching &ldquo;{query}&rdquo; in {selectedCategory}
            </p>
            <button
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="mt-2 text-[11px] font-mono text-emerald-600 dark:text-[#d4ff00] hover:underline font-bold"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
