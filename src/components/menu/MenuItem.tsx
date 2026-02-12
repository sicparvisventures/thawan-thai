'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Flame, Leaf, ChevronDown, ChevronUp } from 'lucide-react';
import type { MenuItem as MenuItemType } from '@/types';
import { formatPrice } from '@/lib/utils/format';
import { useCartStore } from '@/lib/store/cart';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

interface MenuItemProps {
  item: MenuItemType;
  index?: number;
}

export function MenuItem({ item, index = 0 }: MenuItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(item, quantity);
    setQuantity(1);
  };

  const spicyIndicator = item.is_spicy && item.spicy_level > 0 && (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: item.spicy_level }).map((_, i) => (
        <Flame key={i} className="w-3.5 h-3.5 text-error" />
      ))}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.2 }}
      className="bg-surface border border-border rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-thawan-green focus-visible:ring-inset"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            {/* Number and Name */}
            <div className="flex items-start gap-2 mb-1">
              {item.number && (
                <span className="text-sm font-medium text-thawan-green bg-thawan-green/10 px-2 py-0.5 rounded">
                  {item.number}
                </span>
              )}
              <h3 className="font-semibold text-primary leading-tight">
                {item.name}
              </h3>
            </div>
            
            {/* Thai name */}
            {item.name_thai && (
              <p className="text-sm text-secondary italic mb-1">
                {item.name_thai}
              </p>
            )}

            {/* Badges */}
            <div className="flex items-center gap-2 mt-2">
              {item.is_vegetarian && (
                <Badge variant="success" size="sm">
                  <Leaf className="w-3 h-3 mr-1" />
                  Vegetarisch
                </Badge>
              )}
              {spicyIndicator}
            </div>
          </div>

          {/* Price and expand indicator */}
          <div className="flex flex-col items-end gap-2">
            <span className="text-lg font-semibold text-thawan-gold whitespace-nowrap">
              {formatPrice(item.price)}
            </span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-5 h-5 text-secondary" />
            </motion.div>
          </div>
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-border pt-3">
              {/* Description */}
              {item.description && (
                <p className="text-secondary text-sm mb-4 leading-relaxed">
                  {item.description}
                </p>
              )}

              {/* Allergens */}
              {item.allergens && item.allergens.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs text-secondary mb-1">Allergenen:</p>
                  <div className="flex flex-wrap gap-1">
                    {item.allergens.map((allergen) => (
                      <span
                        key={allergen}
                        className="text-xs bg-warning/10 text-warning px-2 py-0.5 rounded"
                      >
                        {allergen}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity and Add to Cart */}
              <div className="flex items-center justify-between gap-4">
                {/* Quantity Selector */}
                <div className="flex items-center gap-3 bg-primary/5 rounded-xl p-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setQuantity(Math.max(1, quantity - 1));
                    }}
                    className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-primary/10 transition-colors ios-press"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-5 h-5 text-primary" />
                  </button>
                  <span className="w-8 text-center font-semibold text-primary tabular-nums">
                    {quantity}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setQuantity(quantity + 1);
                    }}
                    className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-primary/10 transition-colors ios-press"
                  >
                    <Plus className="w-5 h-5 text-primary" />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <Button
                  variant="primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart();
                  }}
                  className="flex-1"
                >
                  <Plus className="w-5 h-5 mr-1" />
                  Toevoegen
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

