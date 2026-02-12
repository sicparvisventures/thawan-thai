'use client';

import { motion } from 'framer-motion';
import type { Category, MenuItem as MenuItemType } from '@/types';
import { MenuItem } from './MenuItem';

interface MenuCategoryProps {
  category: Category;
  items: MenuItemType[];
}

export function MenuCategory({ category, items }: MenuCategoryProps) {
  if (items.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      id={`category-${category.id}`}
      className="scroll-mt-32"
    >
      <div className="sticky top-16 z-10 bg-background/95 backdrop-blur-sm py-3 -mx-4 px-4 border-b border-border">
        <h2 className="text-lg font-semibold text-brand-teal">
          {category.name}
        </h2>
        {category.name_thai && (
          <p className="text-sm text-secondary italic">{category.name_thai}</p>
        )}
      </div>
      
      <div className="space-y-3 pt-4">
        {items.map((item, index) => (
          <MenuItem key={item.id} item={item} index={index} />
        ))}
      </div>
    </motion.section>
  );
}

