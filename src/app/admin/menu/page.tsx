'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Plus, Edit2, Trash2, Eye, EyeOff, ChefHat } from 'lucide-react';
import FoodioTopbar from '@/components/FoodioTopbar';
import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';

type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  original_price?: number;
  available: boolean;
  popular: boolean;
  prep_time: string;
  rating: number;
  review_count: number;
  image: string;
  created_at: string;
  updated_at: string;
};

type Category = {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  created_at: string;
};

export default function MenuManagement() {
  const router = useRouter();
  const { user, isAdmin, loading } = useAuth();
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tab, setTab] = useState<'items' | 'categories'>('items');
  const [pageLoading, setPageLoading] = useState(true);
  const supabase = createClient();

  // Auth guard
  useEffect(() => {
    if (!loading && (!user || !isAdmin())) {
      router.replace('/homepage');
    }
  }, [user, loading, isAdmin]);

  // Fetch menu items and categories
  useEffect(() => {
    if (user && isAdmin()) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      const [itemsRes, categoriesRes] = await Promise.all([
        supabase.from('menu_items').select('*').order('name'),
        supabase.from('categories').select('*').order('name'),
      ]);

      if (itemsRes.error) throw itemsRes.error;
      if (categoriesRes.error) throw categoriesRes.error;

      setMenuItems((itemsRes.data as MenuItem[]) || []);
      setCategories((categoriesRes.data as Category[]) || []);
    } catch (error) {
      console.error('Failed to load menu data:', error);
      toast.error('Failed to load menu data');
    } finally {
      setPageLoading(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (!confirm('Delete this menu item?')) return;
    try {
      const { error } = await supabase.from('menu_items').delete().eq('id', id);
      if (error) throw error;
      setMenuItems(prev => prev.filter(i => i.id !== id));
      toast.success('Menu item deleted');
    } catch (error) {
      console.error('Failed to delete item:', error);
      toast.error('Failed to delete item');
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!confirm('Delete this category?')) return;
    try {
      const { error } = await supabase.from('categories').delete().eq('id', id);
      if (error) throw error;
      setCategories(prev => prev.filter(c => c.id !== id));
      toast.success('Category deleted');
    } catch (error) {
      console.error('Failed to delete category:', error);
      toast.error('Failed to delete category');
    }
  };

  const toggleItemAvailability = async (item: MenuItem) => {
    try {
      const newAvailability = !item.available;
      const { error } = await supabase.from('menu_items').update({ available: newAvailability }).eq('id', item.id);
      if (error) throw error;
      setMenuItems(prev =>
        prev.map(i => (i.id === item.id ? { ...i, available: newAvailability } : i))
      );
      const status = newAvailability ? 'available' : 'unavailable';
      toast.success(`Item marked as ${status}`);
    } catch (error) {
      console.error('Failed to update availability:', error);
      toast.error('Failed to update availability');
    }
  };

  if (loading || pageLoading) {
    return (
      <div className="min-h-screen bg-cream">
        <FoodioTopbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-3 border-[#2D5016]/20 border-t-[#2D5016] rounded-full animate-spin" />
            <p className="text-sm text-[#9B9B9B]">Loading menu management…</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user || !isAdmin()) return null;

  return (
    <div className="min-h-screen bg-cream">
      <FoodioTopbar />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#2D5016] flex items-center justify-center">
              <ChefHat size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-800 text-[#1C1C1C]">Menu Management</h1>
              <p className="text-sm text-[#9B9B9B]">Manage menu items and categories</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-4 mb-8 border-b border-[#E8DDD0]">
          <button
            onClick={() => { setTab('items'); setShowForm(false); }}
            className={`px-6 py-3 font-600 text-sm border-b-2 transition-colors ${
              tab === 'items'
                ? 'border-[#2D5016] text-[#2D5016]'
                : 'border-transparent text-[#9B9B9B] hover:text-[#6B6B6B]'
            }`}
          >
            Menu Items ({menuItems.length})
          </button>
          <button
            onClick={() => { setTab('categories'); setShowCategoryForm(false); }}
            className={`px-6 py-3 font-600 text-sm border-b-2 transition-colors ${
              tab === 'categories'
                ? 'border-[#2D5016] text-[#2D5016]'
                : 'border-transparent text-[#9B9B9B] hover:text-[#6B6B6B]'
            }`}
          >
            Categories ({categories.length})
          </button>
        </div>

        {/* Menu Items Tab */}
        {tab === 'items' && (
          <div>
            <button
              onClick={() => { setShowForm(true); setEditingItem(null); }}
              className="mb-6 flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2D5016] text-white font-600 hover:bg-[#3D6B1F] transition-colors"
            >
              <Plus size={18} />
              Add Menu Item
            </button>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItems.map(item => (
                <div key={item.id} className="bg-white rounded-2xl border border-[#E8DDD0] overflow-hidden hover:shadow-card-hover transition-all">
                  <div className="relative h-48 bg-gray-200 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop';
                      }}
                    />
                    {!item.available && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="text-white font-600">Unavailable</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-700 text-[#1C1C1C] mb-1">{item.name}</h3>
                    <p className="text-sm text-[#6B6B6B] mb-3 line-clamp-2">{item.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-base font-800 text-[#2D5016]">${item.price.toFixed(2)}</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-[#F5F0E8] text-[#6B6B6B]">{item.category}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleItemAvailability(item)}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg border border-[#E8DDD0] text-sm font-500 hover:bg-[#F5F0E8] transition-colors"
                      >
                        {item.available ? <Eye size={14} /> : <EyeOff size={14} />}
                        {item.available ? 'Available' : 'Hidden'}
                      </button>
                      <button
                        onClick={() => { setEditingItem(item); setShowForm(true); }}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-[#2D5016] text-white text-sm font-500 hover:bg-[#3D6B1F] transition-colors"
                      >
                        <Edit2 size={14} />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="px-3 py-2 rounded-lg border border-red-200 text-red-600 text-sm font-500 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Categories Tab */}
        {tab === 'categories' && (
          <div>
            <button
              onClick={() => { setShowCategoryForm(true); setEditingCategory(null); }}
              className="mb-6 flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2D5016] text-white font-600 hover:bg-[#3D6B1F] transition-colors"
            >
              <Plus size={18} />
              Add Category
            </button>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map(category => (
                <div key={category.id} className="bg-white rounded-2xl border border-[#E8DDD0] p-4 hover:shadow-card-hover transition-all">
                  <h3 className="font-700 text-[#1C1C1C] mb-2">{category.name}</h3>
                  <p className="text-sm text-[#6B6B6B] mb-4">{category.description || 'No description'}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setEditingCategory(category); setShowCategoryForm(true); }}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-[#2D5016] text-white text-sm font-500 hover:bg-[#3D6B1F] transition-colors"
                    >
                      <Edit2 size={14} />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(category.id)}
                      className="flex-1 px-3 py-2 rounded-lg border border-red-200 text-red-600 text-sm font-500 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
