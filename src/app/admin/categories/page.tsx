'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Plus, Edit2, Trash2, X, Check, GripVertical } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAdminStore } from '@/lib/store/admin';
import type { Category } from '@/types';

export default function AdminCategoriesPage() {
  const router = useRouter();
  const { isAuthenticated, categories, menuItems, addCategory, updateCategory, deleteCategory } = useAdminStore();
  
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  const sortedCategories = [...categories].sort((a, b) => a.sort_order - b.sort_order);

  const getItemCount = (categoryId: string) => {
    return menuItems.filter((item) => item.category_id === categoryId).length;
  };

  const handleDelete = (id: string) => {
    const itemCount = getItemCount(id);
    if (itemCount > 0) {
      if (!confirm(`Deze categorie bevat ${itemCount} items. Weet je zeker dat je deze wilt verwijderen? Alle items worden ook verwijderd.`)) {
        return;
      }
    } else if (!confirm('Weet je zeker dat je deze categorie wilt verwijderen?')) {
      return;
    }
    deleteCategory(id);
  };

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
              <h1 className="text-2xl font-bold text-primary">Categorieën</h1>
              <p className="text-sm text-secondary">{categories.length} categorieën</p>
            </div>
          </div>
          <Button variant="primary" onClick={() => setIsAddingNew(true)}>
            <Plus className="w-5 h-5 mr-1" />
            Nieuw
          </Button>
        </div>

        {/* Categories List */}
        <div className="space-y-3">
          {sortedCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card padding="md">
                <div className="flex items-center gap-3">
                  <div className="text-secondary cursor-grab">
                    <GripVertical className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-primary">{category.name}</h3>
                    {category.name_thai && (
                      <p className="text-sm text-secondary italic">{category.name_thai}</p>
                    )}
                    <p className="text-xs text-secondary mt-1">
                      {getItemCount(category.id)} items
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setEditingCategory(category)}
                      className="p-2 rounded-lg text-brand-teal hover:bg-brand-teal/10 transition-colors"
                      title="Bewerken"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(category.id)}
                      className="p-2 rounded-lg text-error hover:bg-error/10 transition-colors"
                      title="Verwijderen"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}

          {categories.length === 0 && (
            <div className="text-center py-12 text-secondary">
              Geen categorieën gevonden
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {(editingCategory || isAddingNew) && (
          <EditCategoryModal
            category={editingCategory}
            existingCategories={categories}
            onSave={(data) => {
              if (editingCategory) {
                updateCategory(editingCategory.id, data);
              } else {
                addCategory(data as Omit<Category, 'id'>);
              }
              setEditingCategory(null);
              setIsAddingNew(false);
            }}
            onClose={() => {
              setEditingCategory(null);
              setIsAddingNew(false);
            }}
          />
        )}
      </AnimatePresence>

      <BottomNav />
    </main>
  );
}

// Edit Category Modal
interface EditCategoryModalProps {
  category: Category | null;
  existingCategories: Category[];
  onSave: (data: Partial<Category>) => void;
  onClose: () => void;
}

function EditCategoryModal({ category, existingCategories, onSave, onClose }: EditCategoryModalProps) {
  const [formData, setFormData] = useState({
    name: category?.name || '',
    name_thai: category?.name_thai || '',
    sort_order: category?.sort_order || existingCategories.length + 1,
    is_active: category?.is_active ?? true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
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
        className="bg-surface w-full max-w-lg rounded-t-3xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-border px-4 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-primary">
            {category ? 'Categorie Bewerken' : 'Nieuwe Categorie'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-primary/5 transition-colors"
          >
            <X className="w-6 h-6 text-primary" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <Input
            label="Naam *"
            placeholder="Naam van de categorie"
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

          <Input
            label="Volgorde"
            type="number"
            value={formData.sort_order.toString()}
            onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })}
          />

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.is_active}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
              className="w-5 h-5 rounded border-border text-brand-teal focus:ring-brand-teal"
            />
            <span className="text-primary">Actief (zichtbaar in menu)</span>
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

