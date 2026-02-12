'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingBag, Phone } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const itemCount = useCartStore((state) => state.getItemCount());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 safe-top ${
          isScrolled
            ? 'bg-surface/95 backdrop-blur-lg border-b border-border shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold text-thawan-green">
                Thawan Thai
              </span>
            </Link>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Phone (desktop only) */}
              <a
                href="tel:093240101"
                className="hidden md:flex items-center gap-2 text-thawan-green hover:text-thawan-green-dark transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span className="font-medium">09/324 01 01</span>
              </a>

              {/* Cart Button */}
              <Link
                href="/cart"
                className="relative p-2 rounded-xl thawan-btn-green text-white transition-all ios-press"
              >
                <ShoppingBag className="w-6 h-6" />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-thawan-gold text-white text-xs font-bold rounded-full flex items-center justify-center shadow-sm"
                  >
                    {itemCount > 99 ? '99+' : itemCount}
                  </motion.span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Header spacer */}
      <div className="h-16" />
    </>
  );
}
