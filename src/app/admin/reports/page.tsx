'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  FileText, 
  Calendar,
  TrendingUp,
  Package,
  DollarSign,
  Download
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useAdminStore } from '@/lib/store/admin';
import { formatCurrency } from '@/lib/utils/format';
import { generateOrderReport } from '@/lib/utils/pdf';

export default function AdminReportsPage() {
  const router = useRouter();
  const { isAuthenticated, orders } = useAdminStore();
  const [dateRange, setDateRange] = useState<'today' | 'week' | 'month' | 'custom'>('week');
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  // Calculate date range
  const getDateRange = () => {
    const now = new Date();
    let startDate: Date;
    let endDate = new Date(now);
    endDate.setHours(23, 59, 59, 999);

    switch (dateRange) {
      case 'today':
        startDate = new Date(now);
        startDate.setHours(0, 0, 0, 0);
        break;
      case 'week':
        startDate = new Date(now);
        startDate.setDate(now.getDate() - 7);
        startDate.setHours(0, 0, 0, 0);
        break;
      case 'month':
        startDate = new Date(now);
        startDate.setMonth(now.getMonth() - 1);
        startDate.setHours(0, 0, 0, 0);
        break;
      case 'custom':
        startDate = customStart ? new Date(customStart) : new Date(now);
        endDate = customEnd ? new Date(customEnd) : new Date(now);
        endDate.setHours(23, 59, 59, 999);
        break;
      default:
        startDate = new Date(now);
        startDate.setDate(now.getDate() - 7);
    }

    return { startDate, endDate };
  };

  const { startDate, endDate } = getDateRange();

  // Filter orders by date range
  const filteredOrders = orders.filter(order => {
    const orderDate = new Date(order.created_at);
    return orderDate >= startDate && orderDate <= endDate;
  });

  // Calculate statistics
  const stats = {
    totalOrders: filteredOrders.length,
    totalRevenue: filteredOrders.reduce((sum, o) => sum + o.total, 0),
    completedOrders: filteredOrders.filter(o => o.status === 'completed').length,
    cancelledOrders: filteredOrders.filter(o => o.status === 'cancelled').length,
    pendingOrders: filteredOrders.filter(o => ['pending', 'confirmed', 'preparing', 'ready'].includes(o.status)).length,
    avgOrderValue: filteredOrders.length > 0 
      ? filteredOrders.reduce((sum, o) => sum + o.total, 0) / filteredOrders.length 
      : 0,
  };

  // Group by day for chart
  const ordersByDay = filteredOrders.reduce((acc, order) => {
    const date = new Date(order.created_at).toLocaleDateString('nl-BE');
    if (!acc[date]) {
      acc[date] = { count: 0, revenue: 0 };
    }
    acc[date].count++;
    acc[date].revenue += order.total;
    return acc;
  }, {} as Record<string, { count: number; revenue: number }>);

  const handleGenerateReport = () => {
    generateOrderReport({
      orders: filteredOrders,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
    });
  };

  const formatDateRange = () => {
    const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' };
    return `${startDate.toLocaleDateString('nl-BE', options)} - ${endDate.toLocaleDateString('nl-BE', options)}`;
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="px-4 py-6 pb-32 max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => router.push('/admin')}
            className="p-2 rounded-xl hover:bg-primary/5 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-primary" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-primary">Rapporten</h1>
            <p className="text-sm text-secondary">{formatDateRange()}</p>
          </div>
          <Button variant="primary" onClick={handleGenerateReport}>
            <Download className="w-4 h-4 mr-2" />
            PDF
          </Button>
        </div>

        {/* Date Range Selector */}
        <Card padding="md" className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-thawan-green" />
            <h2 className="font-semibold text-primary">Periode</h2>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { value: 'today', label: 'Vandaag' },
              { value: 'week', label: 'Week' },
              { value: 'month', label: 'Maand' },
              { value: 'custom', label: 'Aangepast' },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setDateRange(option.value as typeof dateRange)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  dateRange === option.value
                    ? 'bg-thawan-green text-white'
                    : 'bg-primary/5 text-secondary hover:bg-primary/10'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          {dateRange === 'custom' && (
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm text-secondary mb-1">Van</label>
                <input
                  type="date"
                  value={customStart}
                  onChange={(e) => setCustomStart(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-primary focus:outline-none focus:ring-2 focus:ring-thawan-green/30"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm text-secondary mb-1">Tot</label>
                <input
                  type="date"
                  value={customEnd}
                  onChange={(e) => setCustomEnd(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-surface text-primary focus:outline-none focus:ring-2 focus:ring-thawan-green/30"
                />
              </div>
            </div>
          )}
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card padding="md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-thawan-green/10 rounded-xl flex items-center justify-center">
                  <Package className="w-5 h-5 text-thawan-green" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">{stats.totalOrders}</p>
                  <p className="text-xs text-secondary">Bestellingen</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card padding="md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-thawan-gold/10 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-thawan-gold" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">{formatCurrency(stats.totalRevenue)}</p>
                  <p className="text-xs text-secondary">Omzet</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card padding="md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">{stats.completedOrders}</p>
                  <p className="text-xs text-secondary">Afgehaald</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card padding="md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-teal/10 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-brand-teal" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">{formatCurrency(stats.avgOrderValue)}</p>
                  <p className="text-xs text-secondary">Gem. bestelling</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Daily Breakdown */}
        <Card padding="lg">
          <h2 className="font-semibold text-primary mb-4">Dagelijks overzicht</h2>
          {Object.keys(ordersByDay).length === 0 ? (
            <p className="text-secondary text-center py-8">Geen bestellingen in deze periode</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(ordersByDay)
                .sort((a, b) => new Date(b[0]).getTime() - new Date(a[0]).getTime())
                .map(([date, data]) => (
                  <div key={date} className="flex items-center justify-between p-3 bg-primary/5 rounded-xl">
                    <div>
                      <p className="font-medium text-primary">{date}</p>
                      <p className="text-sm text-secondary">{data.count} bestelling(en)</p>
                    </div>
                    <p className="font-bold text-thawan-gold">{formatCurrency(data.revenue)}</p>
                  </div>
                ))}
            </div>
          )}
        </Card>

        {/* Additional Stats */}
        <div className="mt-6 p-4 bg-thawan-yellow-soft rounded-xl">
          <h3 className="font-semibold text-primary mb-2">Status Overzicht</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-lg font-bold text-warning">{stats.pendingOrders}</p>
              <p className="text-xs text-secondary">Actief</p>
            </div>
            <div>
              <p className="text-lg font-bold text-success">{stats.completedOrders}</p>
              <p className="text-xs text-secondary">Afgehaald</p>
            </div>
            <div>
              <p className="text-lg font-bold text-error">{stats.cancelledOrders}</p>
              <p className="text-xs text-secondary">Geannuleerd</p>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </main>
  );
}

