'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { Category } from '@/types';

interface CategoryNavProps {
  categories: Category[];
  activeCategory: string | null;
  onCategoryClick: (categoryId: string) => void;
}

export function CategoryNav({
  categories,
  activeCategory,
  onCategoryClick,
}: CategoryNavProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftShadow, setShowLeftShadow] = useState(false);
  const [showRightShadow, setShowRightShadow] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        setShowLeftShadow(scrollLeft > 0);
        setShowRightShadow(scrollLeft < scrollWidth - clientWidth - 10);
      }
    };

    const scrollEl = scrollRef.current;
    if (scrollEl) {
      scrollEl.addEventListener('scroll', handleScroll);
      handleScroll();
    }

    return () => scrollEl?.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll active category into view
  useEffect(() => {
    if (activeCategory && scrollRef.current) {
      const activeButton = scrollRef.current.querySelector(
        `[data-category="${activeCategory}"]`
      ) as HTMLElement;
      if (activeButton) {
        const scrollContainer = scrollRef.current;
        const containerRect = scrollContainer.getBoundingClientRect();
        const buttonRect = activeButton.getBoundingClientRect();
        
        if (buttonRect.left < containerRect.left || buttonRect.right > containerRect.right) {
          activeButton.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center',
          });
        }
      }
    }
  }, [activeCategory]);

  return (
    <div className="relative">
      {/* Left shadow */}
      <div
        className={`absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none transition-opacity ${
          showLeftShadow ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Right shadow */}
      <div
        className={`absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none transition-opacity ${
          showRightShadow ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Scrollable container */}
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto scrollbar-hide py-2 -mx-4 px-4"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              data-category={category.id}
              onClick={() => onCategoryClick(category.id)}
              className={`relative flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ios-press ${
                isActive
                  ? 'text-white'
                  : 'text-secondary hover:text-primary hover:bg-primary/5'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="categoryIndicator"
                  className="absolute inset-0 bg-thawan-green rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10">{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

