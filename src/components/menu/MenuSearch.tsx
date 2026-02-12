'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import type { MenuItem } from '@/types';
import { searchMenuItems } from '@/lib/data/menu';
import { formatPrice } from '@/lib/utils/format';
import { useCartStore } from '@/lib/store/cart';

interface MenuSearchProps {
  onClose?: () => void;
}

export function MenuSearch({ onClose }: MenuSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<MenuItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim()) {
        setIsSearching(true);
        const searchResults = searchMenuItems(query);
        setResults(searchResults);
        setIsSearching(false);
      } else {
        setResults([]);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  const handleAddToCart = (item: MenuItem) => {
    addItem(item, 1);
  };

  return (
    <div className="w-full">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Zoek gerecht, nummer of ingrediënt..."
          className="w-full bg-primary/5 border-0 rounded-xl pl-12 pr-12 py-3 text-base text-primary placeholder:text-secondary/60 focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
        />
        {query && (
          <button
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-primary/10 transition-colors"
          >
            <X className="w-5 h-5 text-secondary" />
          </button>
        )}
      </div>

      {/* Search Results */}
      <AnimatePresence>
        {query.trim() && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4"
          >
            {isSearching ? (
              <div className="text-center py-8 text-secondary">
                Zoeken...
              </div>
            ) : results.length > 0 ? (
              <div className="space-y-2">
                <p className="text-sm text-secondary mb-3">
                  {results.length} resultaten gevonden
                </p>
                {results.slice(0, 10).map((item) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={() => handleAddToCart(item)}
                    className="w-full bg-surface border border-border rounded-xl p-3 text-left hover:border-brand-teal/30 transition-colors ios-press"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          {item.number && (
                            <span className="text-xs font-medium text-brand-teal bg-brand-teal/10 px-1.5 py-0.5 rounded">
                              {item.number}
                            </span>
                          )}
                          <span className="font-medium text-primary truncate">
                            {item.name}
                          </span>
                        </div>
                        {item.name_thai && (
                          <p className="text-xs text-secondary italic mt-0.5">
                            {item.name_thai}
                          </p>
                        )}
                      </div>
                      <span className="text-brand-gold font-semibold whitespace-nowrap">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                  </motion.button>
                ))}
                {results.length > 10 && (
                  <p className="text-sm text-secondary text-center pt-2">
                    En {results.length - 10} meer resultaten...
                  </p>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-secondary">
                Geen resultaten gevonden voor "{query}"
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

