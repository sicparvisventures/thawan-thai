'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  UtensilsCrossed, 
  Package, 
  ClipboardList, 
  LogOut, 
  ChevronRight, 
  MessageSquare,
  Clock,
  FileText
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Button } from '@/components/ui/Button';
import { useAdminStore } from '@/lib/store/admin';

export default function AdminDashboard() {
  const router = useRouter();
  const { isAuthenticated, logout, menuItems, categories, orders, timeSlotConfig } = useAdminStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = () => {
    logout();
    router.push('/admin/login');
  };

  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'confirmed' || o.status === 'preparing');

  // Settings sections - iOS style grouped lists
  const orderSection = {
    title: 'Bestellingen',
    items: [
      {
        href: '/admin/orders',
        label: 'Bestellingen',
        value: pendingOrders.length > 0 ? `${pendingOrders.length} actief` : 'Geen actief',
        icon: ClipboardList,
        highlight: pendingOrders.length > 0,
      },
      {
        href: '/admin/reports',
        label: 'Rapporten',
        value: 'PDF export',
        icon: FileText,
        highlight: false,
      },
    ],
  };

  const menuSection = {
    title: 'Menu',
    items: [
      {
        href: '/admin/menu',
        label: 'Menu Items',
        value: `${menuItems.length} items`,
        icon: UtensilsCrossed,
        highlight: false,
      },
      {
        href: '/admin/categories',
        label: 'Categorieën',
        value: `${categories.length} categorieën`,
        icon: Package,
        highlight: false,
      },
    ],
  };

  const settingsSection = {
    title: 'Instellingen',
    items: [
      {
        href: '/admin/timeslots',
        label: 'Tijdsloten',
        value: timeSlotConfig.enabled ? 'Actief' : 'Uitgeschakeld',
        icon: Clock,
        highlight: false,
      },
      {
        href: '/admin/popup',
        label: 'Popup Bericht',
        value: 'Homepage banner',
        icon: MessageSquare,
        highlight: false,
      },
    ],
  };

  const sections = [orderSection, menuSection, settingsSection];

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="px-4 py-6 pb-32">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-primary">Instellingen</h1>
            <p className="text-sm text-secondary">Thawan Thai beheer</p>
          </div>
          <Button variant="ghost" onClick={handleLogout} className="text-error">
            <LogOut className="w-5 h-5" />
          </Button>
        </div>

        {/* Settings Sections */}
        <div className="space-y-8">
          {sections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              <h2 className="text-xs font-semibold text-secondary uppercase tracking-wider mb-2 px-4">
                {section.title}
              </h2>
              <div className="bg-surface rounded-2xl border border-border overflow-hidden">
                {section.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  const isLast = itemIndex === section.items.length - 1;
                  
                  return (
                    <Link key={item.href} href={item.href}>
                      <div 
                        className={`flex items-center gap-4 px-4 py-3.5 active:bg-primary/5 transition-colors ${
                          !isLast ? 'border-b border-border' : ''
                        } ${item.highlight ? 'bg-thawan-gold/5' : ''}`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          item.highlight 
                            ? 'bg-thawan-gold/15' 
                            : 'bg-thawan-green/10'
                        }`}>
                          <Icon className={`w-4.5 h-4.5 ${
                            item.highlight 
                              ? 'text-thawan-gold' 
                              : 'text-thawan-green'
                          }`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-primary font-medium">{item.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {item.highlight && pendingOrders.length > 0 ? (
                            <span className="px-2 py-0.5 bg-thawan-gold text-white text-xs font-semibold rounded-full">
                              {pendingOrders.length}
                            </span>
                          ) : (
                            <span className="text-secondary text-sm">{item.value}</span>
                          )}
                          <ChevronRight className="w-4 h-4 text-tertiary" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Version Info */}
        <div className="mt-12 text-center">
          <p className="text-xs text-tertiary">
            Thawan Thai Admin v1.0
          </p>
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
