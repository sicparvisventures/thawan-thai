'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Clock, 
  User, 
  Phone, 
  Package,
  CheckCircle,
  XCircle,
  ChefHat,
  Search,
  Filter,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useAdminStore } from '@/lib/store/admin';
import { formatCurrency } from '@/lib/utils/format';
import type { Order, OrderStatus } from '@/types';

const statusConfig: Record<OrderStatus, { label: string; color: string; bgColor: string; icon: React.ElementType }> = {
  pending: { label: 'In afwachting', color: 'text-warning', bgColor: 'bg-warning/10', icon: Clock },
  confirmed: { label: 'Bevestigd', color: 'text-blue-600', bgColor: 'bg-blue-100', icon: CheckCircle },
  preparing: { label: 'In bereiding', color: 'text-brand-orange', bgColor: 'bg-brand-orange/10', icon: ChefHat },
  ready: { label: 'Klaar', color: 'text-success', bgColor: 'bg-success/10', icon: Package },
  completed: { label: 'Afgehaald', color: 'text-brand-teal', bgColor: 'bg-brand-teal/10', icon: CheckCircle },
  cancelled: { label: 'Geannuleerd', color: 'text-error', bgColor: 'bg-error/10', icon: XCircle },
};

export default function AdminOrdersPage() {
  const router = useRouter();
  const { isAuthenticated, orders, updateOrderStatus, deleteOrder } = useAdminStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = 
      order.order_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer_phone.includes(searchQuery);
    
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('nl-BE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus);
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  const handleDelete = (order: Order) => {
    setOrderToDelete(order);
  };

  const confirmDelete = () => {
    if (orderToDelete) {
      deleteOrder(orderToDelete.id);
      setOrderToDelete(null);
      if (selectedOrder?.id === orderToDelete.id) {
        setSelectedOrder(null);
      }
    }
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
          <div>
            <h1 className="text-2xl font-bold text-primary">Bestellingen</h1>
            <p className="text-sm text-secondary">{orders.length} totaal</p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary" />
            <input
              type="text"
              placeholder="Zoek op bestelnummer, naam of telefoon..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-surface text-primary placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-brand-teal/30 focus:border-brand-teal"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as OrderStatus | 'all')}
              className="pl-10 pr-8 py-3 rounded-xl border border-border bg-surface text-primary appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-teal/30 focus:border-brand-teal"
            >
              <option value="all">Alle statussen</option>
              {Object.entries(statusConfig).map(([key, { label }]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <Card padding="lg" className="text-center">
            <Package className="w-12 h-12 text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-primary mb-2">
              {orders.length === 0 ? 'Nog geen bestellingen' : 'Geen resultaten'}
            </h3>
            <p className="text-secondary">
              {orders.length === 0 
                ? 'Bestellingen verschijnen hier zodra klanten bestellen.'
                : 'Probeer een andere zoekopdracht of filter.'}
            </p>
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredOrders.map((order, index) => {
              const status = statusConfig[order.status];
              const StatusIcon = status.icon;
              
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    variant="interactive"
                    padding="md"
                    onClick={() => setSelectedOrder(order)}
                    className="cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-brand-teal text-lg">
                            {order.order_number}
                          </span>
                          <Badge className={`${status.bgColor} ${status.color}`}>
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {status.label}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-secondary mb-2">
                          <span className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {order.customer_name}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            {order.customer_phone}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-secondary">
                          <Clock className="w-4 h-4" />
                          <span>{formatDate(order.created_at)}</span>
                          {order.pickup_time && (
                            <span className="text-brand-teal font-medium">
                              Afhalen: {order.pickup_time}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-primary">
                          {formatCurrency(order.total)}
                        </p>
                        <p className="text-xs text-secondary">
                          {order.items?.length || 0} item(s)
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ opacity: 0, y: '100%' }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 bg-surface rounded-t-3xl z-50 max-h-[85vh] overflow-y-auto"
            >
              <div className="p-6">
                {/* Handle */}
                <div className="w-12 h-1 bg-border rounded-full mx-auto mb-6" />
                
                {/* Order Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-brand-teal">
                      {selectedOrder.order_number}
                    </h2>
                    <p className="text-sm text-secondary">
                      {formatDate(selectedOrder.created_at)}
                    </p>
                  </div>
                  <Badge className={`${statusConfig[selectedOrder.status].bgColor} ${statusConfig[selectedOrder.status].color}`}>
                    {statusConfig[selectedOrder.status].label}
                  </Badge>
                </div>

                {/* Customer Info */}
                <Card padding="md" className="mb-4">
                  <h3 className="font-semibold text-primary mb-3">Klantgegevens</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-secondary" />
                      <span className="text-primary">{selectedOrder.customer_name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-secondary" />
                      <a href={`tel:${selectedOrder.customer_phone}`} className="text-brand-teal">
                        {selectedOrder.customer_phone}
                      </a>
                    </div>
                    {selectedOrder.pickup_time && (
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-secondary" />
                        <span className="text-primary">Afhalen: {selectedOrder.pickup_time}</span>
                      </div>
                    )}
                    {selectedOrder.notes && (
                      <div className="mt-2 p-2 bg-brand-cream rounded-lg">
                        <p className="text-sm text-secondary">
                          <strong>Opmerking:</strong> {selectedOrder.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </Card>

                {/* Order Items */}
                <Card padding="md" className="mb-4">
                  <h3 className="font-semibold text-primary mb-3">Bestelling</h3>
                  <div className="space-y-3">
                    {selectedOrder.items?.map((item) => (
                      <div key={item.id} className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="text-primary">
                            <span className="font-medium">{item.quantity}x</span>{' '}
                            {item.menu_item?.name || 'Item'}
                          </p>
                          {item.notes && (
                            <p className="text-xs text-secondary">{item.notes}</p>
                          )}
                        </div>
                        <p className="font-medium text-primary">
                          {formatCurrency(item.total_price)}
                        </p>
                      </div>
                    ))}
                    <div className="border-t border-border pt-3 mt-3">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-primary">Totaal</span>
                        <span className="text-xl font-bold text-brand-teal">
                          {formatCurrency(selectedOrder.total)}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Delete Button */}
                <div className="mb-4">
                  <Button
                    variant="ghost"
                    fullWidth
                    onClick={() => handleDelete(selectedOrder)}
                    className="text-error hover:bg-error/10 border border-error/20"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Bestelling verwijderen
                  </Button>
                </div>

                {/* Status Actions */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-primary mb-3">Status wijzigen</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedOrder.status !== 'confirmed' && selectedOrder.status !== 'cancelled' && (
                      <Button
                        variant="secondary"
                        onClick={() => handleStatusChange(selectedOrder.id, 'confirmed')}
                        className="text-blue-600 border-blue-200 hover:bg-blue-50"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Bevestigen
                      </Button>
                    )}
                    {selectedOrder.status !== 'preparing' && selectedOrder.status !== 'cancelled' && (
                      <Button
                        variant="secondary"
                        onClick={() => handleStatusChange(selectedOrder.id, 'preparing')}
                        className="text-brand-orange border-brand-orange/30 hover:bg-brand-orange/10"
                      >
                        <ChefHat className="w-4 h-4 mr-2" />
                        In bereiding
                      </Button>
                    )}
                    {selectedOrder.status !== 'ready' && selectedOrder.status !== 'cancelled' && (
                      <Button
                        variant="secondary"
                        onClick={() => handleStatusChange(selectedOrder.id, 'ready')}
                        className="text-success border-success/30 hover:bg-success/10"
                      >
                        <Package className="w-4 h-4 mr-2" />
                        Klaar
                      </Button>
                    )}
                    {selectedOrder.status !== 'completed' && selectedOrder.status !== 'cancelled' && (
                      <Button
                        variant="primary"
                        onClick={() => handleStatusChange(selectedOrder.id, 'completed')}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Afgehaald
                      </Button>
                    )}
                  </div>
                  {selectedOrder.status !== 'cancelled' && selectedOrder.status !== 'completed' && (
                    <Button
                      variant="ghost"
                      fullWidth
                      onClick={() => handleStatusChange(selectedOrder.id, 'cancelled')}
                      className="text-error hover:bg-error/10 mt-2"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Annuleren
                    </Button>
                  )}
                </div>

                {/* Close Button */}
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => setSelectedOrder(null)}
                  className="mt-4"
                >
                  Sluiten
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {orderToDelete && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOrderToDelete(null)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <Card padding="lg" className="max-w-md w-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-error/10 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-error" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-primary">
                      Bestelling verwijderen?
                    </h3>
                    <p className="text-sm text-secondary">
                      Deze actie kan niet ongedaan worden gemaakt.
                    </p>
                  </div>
                </div>
                
                <div className="mb-6 p-3 bg-brand-cream rounded-lg">
                  <p className="text-sm text-primary">
                    <strong>Bestelnummer:</strong> {orderToDelete.order_number}
                  </p>
                  <p className="text-sm text-primary mt-1">
                    <strong>Klant:</strong> {orderToDelete.customer_name}
                  </p>
                  <p className="text-sm text-primary mt-1">
                    <strong>Totaal:</strong> {formatCurrency(orderToDelete.total)}
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    fullWidth
                    onClick={() => setOrderToDelete(null)}
                  >
                    Annuleren
                  </Button>
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={confirmDelete}
                    className="bg-error hover:bg-error/90 text-white"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Verwijderen
                  </Button>
                </div>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <BottomNav />
    </main>
  );
}

