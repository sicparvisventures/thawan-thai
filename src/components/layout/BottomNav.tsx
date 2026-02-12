'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, UtensilsCrossed, ShoppingBag, User } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/menu', icon: UtensilsCrossed, label: 'Menu' },
  { href: '/cart', icon: ShoppingBag, label: 'Winkelmand' },
  { href: '/admin', icon: User, label: 'Admin' },
];

export function BottomNav() {
  const pathname = usePathname();
  const itemCount = useCartStore((state) => state.getItemCount());

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 thawan-nav border-t border-border safe-bottom">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          const isCart = item.href === '/cart';

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center justify-center w-16 h-full ios-press"
            >
              <motion.div
                initial={false}
                animate={{
                  scale: isActive ? 1 : 0.95,
                }}
                className={`relative flex items-center justify-center w-10 h-10 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-thawan-green/10' 
                    : 'hover:bg-thawan-green/5'
                }`}
              >
                <Icon
                  className={`w-6 h-6 transition-colors ${
                    isActive ? 'text-thawan-green' : 'text-secondary'
                  }`}
                />
                {isCart && itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-thawan-gold text-white text-xs font-bold rounded-full flex items-center justify-center shadow-sm"
                  >
                    {itemCount > 99 ? '99+' : itemCount}
                  </motion.span>
                )}
              </motion.div>
              <span
                className={`text-[11px] font-medium mt-0.5 transition-colors ${
                  isActive ? 'text-thawan-green' : 'text-secondary'
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

