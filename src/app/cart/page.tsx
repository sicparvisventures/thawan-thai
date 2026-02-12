'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { CartItem, CartSummary } from '@/components/cart';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/lib/store/cart';

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const itemCount = useCartStore((state) => state.getItemCount());

  const isEmpty = items.length === 0;

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="px-4 py-6 pb-32">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Link
              href="/menu"
              className="p-2 rounded-xl hover:bg-primary/5 transition-colors ios-press"
            >
              <ArrowLeft className="w-6 h-6 text-primary" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-primary">Winkelmand</h1>
              {!isEmpty && (
                <p className="text-sm text-secondary">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'}
                </p>
              )}
            </div>
          </div>

          {!isEmpty && (
            <button
              onClick={clearCart}
              className="flex items-center gap-1 text-sm text-error hover:text-error/80 transition-colors ios-press"
            >
              <Trash2 className="w-4 h-4" />
              <span>Leegmaken</span>
            </button>
          )}
        </div>

        {isEmpty ? (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 text-secondary" />
            </div>
            <h2 className="text-xl font-semibold text-primary mb-2">
              Je winkelmand is leeg
            </h2>
            <p className="text-secondary mb-8 max-w-sm mx-auto">
              Voeg heerlijke Thaise gerechten toe aan je winkelmand om te bestellen.
            </p>
            <Link href="/menu">
              <Button variant="primary" size="lg">
                Bekijk het menu
              </Button>
            </Link>
          </motion.div>
        ) : (
          /* Cart Content */
          <div className="space-y-6">
            {/* Cart Items */}
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {items.map((item, index) => (
                  <CartItem key={item.menuItem.id} item={item} index={index} />
                ))}
              </AnimatePresence>
            </div>

            {/* Add More Items Link */}
            <Link
              href="/menu"
              className="block text-center py-3 text-thawan-green font-medium hover:text-thawan-green-dark transition-colors"
            >
              + Meer toevoegen
            </Link>

            {/* Cart Summary */}
            <CartSummary />

            {/* Checkout Button */}
            <Link href="/checkout" className="block">
              <Button variant="gold" size="lg" fullWidth>
                Doorgaan naar afrekenen
              </Button>
            </Link>
          </div>
        )}
      </div>

      <BottomNav />
    </main>
  );
}

