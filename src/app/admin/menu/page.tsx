'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Eye, 
  EyeOff,
  X,
  Check,
  Flame,
  Leaf
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { useAdminStore } from '@/lib/store/admin';
import { formatPrice } from '@/lib/utils/format';
import type { MenuItem } from '@/types';

export default function AdminMenuPage() {
  return (
    <Suspense fallback={<AdminMenuPageLoading />}>
      <AdminMenuPageContent />
    </Suspense>
  );
}

function AdminMenuPageLoading() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="px-4 py-6 pb-32 flex items-center justify-center">
        <div className="animate-pulse text-secondary">Laden...</div>
      </div>
      <BottomNav />
    </main>
  );
}

function AdminMenuPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated, menuItems, categories, updateMenuItem, deleteMenuItem, toggleItemAvailability, addMenuItem } = useAdminStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (searchParams.get('action') === 'add') {
      setIsAddingNew(true);
    }
  }, [searchParams]);

  if (!isAuthenticated) {
    return null;
  }

  const filteredItems = menuItems
    .filter((item) => {
      if (selectedCategory !== 'all' && item.category_id !== selectedCategory) {
        return false;
      }
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(query) ||
          item.number?.toLowerCase().includes(query) ||
          item.name_thai?.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .sort((a, b) => a.sort_order - b.sort_order);

  const handleDelete = (id: string) => {
    if (confirm('Weet je zeker dat je dit item wilt verwijderen?')) {
      deleteMenuItem(id);
    }
  };

  const categoryOptions = [
    { value: 'all', label: 'Alle categorieën' },
    ...categories.map((cat) => ({ value: cat.id, label: cat.name })),
  ];

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="px-4 py-6 pb-32">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="p-2 rounded-xl hover:bg-primary/5 transition-colors ios-press"
            >
              <ArrowLeft className="w-6 h-6 text-primary" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-primary">Menu Beheer</h1>
              <p className="text-sm text-secondary">{menuItems.length} items</p>
            </div>
          </div>
          <Button variant="primary" onClick={() => setIsAddingNew(true)}>
            <Plus className="w-5 h-5 mr-1" />
            Nieuw
          </Button>
        </div>

        {/* Filters */}
        <div className="space-y-3 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Zoek item..."
              className="w-full bg-primary/5 border-0 rounded-xl pl-12 pr-4 py-3 text-base text-primary placeholder:text-secondary/60 focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
            />
          </div>
          <Select
            options={categoryOptions}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          />
        </div>

        {/* Items List */}
        <div className="space-y-3">
          {filteredItems.map((item) => (
            <Card key={item.id} padding="md">
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2 mb-1">
                    {item.number && (
                      <span className="text-xs font-medium text-brand-teal bg-brand-teal/10 px-1.5 py-0.5 rounded flex-shrink-0">
                        {item.number}
                      </span>
                    )}
                    <h3 className={`font-medium leading-tight ${!item.is_available ? 'text-secondary line-through' : 'text-primary'}`}>
                      {item.name}
                    </h3>
                  </div>
                  {item.name_thai && (
                    <p className="text-xs text-secondary italic mb-1">{item.name_thai}</p>
                  )}
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-brand-gold font-semibold">
                      {formatPrice(item.price)}
                    </span>
                    {item.is_vegetarian && (
                      <Badge variant="success" size="sm">
                        <Leaf className="w-3 h-3" />
                      </Badge>
                    )}
                    {item.is_spicy && (
                      <div className="flex">
                        {Array.from({ length: item.spicy_level }).map((_, i) => (
                          <Flame key={i} className="w-3 h-3 text-error" />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => toggleItemAvailability(item.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      item.is_available 
                        ? 'text-success hover:bg-success/10' 
                        : 'text-secondary hover:bg-primary/5'
                    }`}
                    title={item.is_available ? 'Beschikbaar' : 'Niet beschikbaar'}
                  >
                    {item.is_available ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => setEditingItem(item)}
                    className="p-2 rounded-lg text-brand-teal hover:bg-brand-teal/10 transition-colors"
                    title="Bewerken"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-lg text-error hover:bg-error/10 transition-colors"
                    title="Verwijderen"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </Card>
          ))}

          {filteredItems.length === 0 && (
            <div className="text-center py-12 text-secondary">
              Geen items gevonden
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {(editingItem || isAddingNew) && (
          <EditItemModal
            item={editingItem}
            categories={categories}
            onSave={(updates) => {
              if (editingItem) {
                updateMenuItem(editingItem.id, updates);
              } else {
                addMenuItem(updates as Omit<MenuItem, 'id'>);
              }
              setEditingItem(null);
              setIsAddingNew(false);
            }}
            onClose={() => {
              setEditingItem(null);
              setIsAddingNew(false);
            }}
          />
        )}
      </AnimatePresence>

      <BottomNav />
    </main>
  );
}

// Edit Item Modal Component
interface EditItemModalProps {
  item: MenuItem | null;
  categories: { id: string; name: string }[];
  onSave: (updates: Partial<MenuItem>) => void;
  onClose: () => void;
}

function EditItemModal({ item, categories, onSave, onClose }: EditItemModalProps) {
  const [formData, setFormData] = useState({
    category_id: item?.category_id || categories[0]?.id || '',
    number: item?.number || '',
    name: item?.name || '',
    name_thai: item?.name_thai || '',
    description: item?.description || '',
    price: item?.price?.toString() || '',
    is_vegetarian: item?.is_vegetarian || false,
    is_spicy: item?.is_spicy || false,
    spicy_level: item?.spicy_level || 0,
    is_available: item?.is_available ?? true,
    sort_order: item?.sort_order || 0,
    allergens: item?.allergens || [],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      price: parseFloat(formData.price) || 0,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="bg-surface w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-surface border-b border-border px-4 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-primary">
            {item ? 'Item Bewerken' : 'Nieuw Item'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-primary/5 transition-colors"
          >
            <X className="w-6 h-6 text-primary" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <Select
            label="Categorie"
            options={categories.map((cat) => ({ value: cat.id, label: cat.name }))}
            value={formData.category_id}
            onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Nummer"
              placeholder="bijv. 1, x 1"
              value={formData.number}
              onChange={(e) => setFormData({ ...formData, number: e.target.value })}
            />
            <Input
              label="Prijs"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </div>

          <Input
            label="Naam *"
            placeholder="Naam van het gerecht"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />

          <Input
            label="Thaise naam"
            placeholder="Optioneel"
            value={formData.name_thai}
            onChange={(e) => setFormData({ ...formData, name_thai: e.target.value })}
          />

          <Textarea
            label="Beschrijving"
            placeholder="Beschrijving en ingrediënten"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />

          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_vegetarian}
                onChange={(e) => setFormData({ ...formData, is_vegetarian: e.target.checked })}
                className="w-5 h-5 rounded border-border text-brand-teal focus:ring-brand-teal"
              />
              <span className="text-primary">Vegetarisch</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_spicy}
                onChange={(e) => setFormData({ ...formData, is_spicy: e.target.checked })}
                className="w-5 h-5 rounded border-border text-brand-teal focus:ring-brand-teal"
              />
              <span className="text-primary">Pikant</span>
            </label>
          </div>

          {formData.is_spicy && (
            <Select
              label="Pikant niveau"
              options={[
                { value: '1', label: 'Mild' },
                { value: '2', label: 'Medium' },
                { value: '3', label: 'Heet' },
              ]}
              value={formData.spicy_level.toString()}
              onChange={(e) => setFormData({ ...formData, spicy_level: parseInt(e.target.value) })}
            />
          )}

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.is_available}
              onChange={(e) => setFormData({ ...formData, is_available: e.target.checked })}
              className="w-5 h-5 rounded border-border text-brand-teal focus:ring-brand-teal"
            />
            <span className="text-primary">Beschikbaar</span>
          </label>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="secondary" fullWidth onClick={onClose}>
              Annuleren
            </Button>
            <Button type="submit" variant="primary" fullWidth>
              <Check className="w-5 h-5 mr-1" />
              Opslaan
            </Button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

