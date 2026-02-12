'use client';

import { formatPrice } from '@/lib/utils/format';
import { useCartStore } from '@/lib/store/cart';

export function CartSummary() {
  const subtotal = useCartStore((state) => state.getSubtotal());
  const total = useCartStore((state) => state.getTotal());

  return (
    <div className="bg-surface border border-border rounded-2xl p-4">
      <h3 className="font-semibold text-primary mb-4">Overzicht</h3>
      
      <div className="space-y-2">
        <div className="flex justify-between text-secondary">
          <span>Subtotaal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        
        <div className="flex justify-between text-secondary">
          <span>Afhalen</span>
          <span className="text-success">Gratis</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-primary">Totaal</span>
          <span className="text-xl font-bold text-brand-gold">
            {formatPrice(total)}
          </span>
        </div>
      </div>

      <p className="mt-4 text-xs text-secondary">
        Betaling bij afhalen. Cash, kaart of online betaling mogelijk.
      </p>
    </div>
  );
}

