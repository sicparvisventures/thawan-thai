'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { MenuCategory, CategoryNav, MenuSearch } from '@/components/menu';
import { getActiveCategories, getMenuItemsByCategory } from '@/lib/data/menu';
import { useCartStore } from '@/lib/store/cart';
import { formatPrice } from '@/lib/utils/format';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const categories = getActiveCategories();
  
  const itemCount = useCartStore((state) => state.getItemCount());
  const total = useCartStore((state) => state.getTotal());

  // Setup intersection observer for category sections
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const categoryId = entry.target.id.replace('category-', '');
            setActiveCategory(categoryId);
          }
        });
      },
      {
        rootMargin: '-100px 0px -70% 0px',
        threshold: 0,
      }
    );

    // Observe all category sections
    categories.forEach((category) => {
      const element = document.getElementById(`category-${category.id}`);
      if (element) {
        observerRef.current?.observe(element);
      }
    });

    return () => observerRef.current?.disconnect();
  }, [categories]);

  const handleCategoryClick = useCallback((categoryId: string) => {
    setActiveCategory(categoryId);
    const element = document.getElementById(`category-${categoryId}`);
    if (element) {
      const headerOffset = 140;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Sticky Header with Category Nav */}
      <div className="sticky top-16 z-30 bg-background border-b border-border">
        <div className="px-4 py-3">
          {/* Search Toggle */}
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="w-full flex items-center gap-3 bg-primary/5 rounded-xl px-4 py-3 text-secondary mb-3 ios-press"
          >
            <Search className="w-5 h-5" />
            <span>Zoek in menu...</span>
          </button>

          {/* Search Panel */}
          {showSearch && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-3"
            >
              <MenuSearch onClose={() => setShowSearch(false)} />
            </motion.div>
          )}

          {/* Category Navigation */}
          {!showSearch && (
            <CategoryNav
              categories={categories}
              activeCategory={activeCategory}
              onCategoryClick={handleCategoryClick}
            />
          )}
        </div>
      </div>

      {/* Menu Content */}
      <div className="px-4 pb-32">
        <div className="space-y-8 pt-4">
          {categories.map((category) => {
            const items = getMenuItemsByCategory(category.id);
            return (
              <MenuCategory
                key={category.id}
                category={category}
                items={items}
              />
            );
          })}
        </div>
      </div>

      {/* Floating Cart Button */}
      {itemCount > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-20 left-4 right-4 z-40"
        >
          <Link href="/cart">
            <motion.button
              whileTap={{ scale: 0.98 }}
              className="w-full thawan-btn-green text-white rounded-2xl px-6 py-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <ShoppingBag className="w-6 h-6" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-thawan-gold text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                </div>
                <span className="font-medium">Bekijk winkelmand</span>
              </div>
              <span className="font-semibold text-lg">
                {formatPrice(total)}
              </span>
            </motion.button>
          </Link>
        </motion.div>
      )}

      <BottomNav />
    </main>
  );
}

