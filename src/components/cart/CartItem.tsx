'use client';

import { motion } from 'framer-motion';
import { Plus, Minus, Trash2 } from 'lucide-react';
import type { CartItem as CartItemType } from '@/types';
import { formatPrice } from '@/lib/utils/format';
import { useCartStore } from '@/lib/store/cart';

interface CartItemProps {
  item: CartItemType;
  index?: number;
}

export function CartItem({ item, index = 0 }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();
  const { menuItem, quantity } = item;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ delay: index * 0.05 }}
      className="bg-surface border border-border rounded-2xl p-4"
    >
      <div className="flex items-start gap-3">
        {/* Item Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2 mb-1">
            {menuItem.number && (
              <span className="text-xs font-medium text-brand-teal bg-brand-teal/10 px-1.5 py-0.5 rounded flex-shrink-0">
                {menuItem.number}
              </span>
            )}
            <h3 className="font-medium text-primary leading-tight">
              {menuItem.name}
            </h3>
          </div>
          {menuItem.name_thai && (
            <p className="text-sm text-secondary italic mb-2">
              {menuItem.name_thai}
            </p>
          )}
          <p className="text-brand-gold font-semibold">
            {formatPrice(menuItem.price)}
          </p>
        </div>

        {/* Quantity Controls */}
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-2 bg-primary/5 rounded-xl p-1">
            <button
              onClick={() => updateQuantity(menuItem.id, quantity - 1)}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-primary/10 transition-colors ios-press"
            >
              <Minus className="w-4 h-4 text-primary" />
            </button>
            <span className="w-6 text-center font-semibold text-primary tabular-nums">
              {quantity}
            </span>
            <button
              onClick={() => updateQuantity(menuItem.id, quantity + 1)}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-primary/10 transition-colors ios-press"
            >
              <Plus className="w-4 h-4 text-primary" />
            </button>
          </div>

          {/* Subtotal */}
          <span className="text-sm font-semibold text-primary">
            {formatPrice(menuItem.price * quantity)}
          </span>
        </div>
      </div>

      {/* Notes */}
      {item.notes && (
        <div className="mt-3 pt-3 border-t border-border">
          <p className="text-sm text-secondary">
            <span className="font-medium">Opmerking:</span> {item.notes}
          </p>
        </div>
      )}

      {/* Remove Button */}
      <button
        onClick={() => removeItem(menuItem.id)}
        className="mt-3 flex items-center gap-1 text-sm text-error hover:text-error/80 transition-colors ios-press"
      >
        <Trash2 className="w-4 h-4" />
        <span>Verwijderen</span>
      </button>
    </motion.div>
  );
}

