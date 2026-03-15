'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Star, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { POPULAR_ITEMS } from '@/lib/mockData';
import { addToCart } from '@/lib/cartStore';
import { useAuth } from '@/contexts/AuthContext';
import AppImage from '@/components/ui/AppImage';

export default function PopularItems() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [addingId, setAddingId] = useState<string | null>(null);

  const handleAdd = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!user || loading) {
      return;
    }
    const item = POPULAR_ITEMS.find(i => i.id === id);
    if (!item) return;
    setAddingId(id);
    await new Promise(r => setTimeout(r, 400));
    addToCart(item, 1);
    if (globalThis.window) {
      globalThis.window.dispatchEvent(new Event('foodio:cart-updated'));
    }
    setAddingId(null);
    toast.success(`${item.name} added to cart`);
  };

  const handleItemClick = (id: string) => {
    router.push(`/menu-detail?id=${id}`);
  };

  return (
    <section id="popular" className="px-4 sm:px-6 lg:px-8 xl:px-10 mb-10">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-2xl font-700 text-[#1C1C1C]">Most Popular</h2>
            <p className="text-sm text-[#9B9B9B]">Customer favorites this week</p>
          </div>
          <button className="flex items-center gap-1.5 text-sm font-600 text-[#2D5016] hover:underline">
            See all <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {POPULAR_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className="flex items-center gap-4 bg-white rounded-2xl p-4 border border-[#E8DDD0] hover:shadow-card-hover hover:border-[#D4C9BB] cursor-pointer transition-all duration-200 group text-left w-full"
            >
              <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-[#F5F0E8]">
                <AppImage
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="64px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-700 text-[#1C1C1C] truncate group-hover:text-[#2D5016] transition-colors">{item.name}</p>
                <div className="flex items-center gap-1 mb-1">
                  <Star size={11} className="text-[#F4A623] fill-[#F4A623]" />
                  <span className="text-xs font-600 text-[#1C1C1C]">{item.rating}</span>
                  <span className="text-xs text-[#9B9B9B]">({item.reviewCount})</span>
                </div>
                <span className="text-sm font-800 text-[#2D5016] tabular-nums">${item.price.toFixed(2)}</span>
              </div>
              <button
                onClick={(e) => handleAdd(e, item.id)}
                disabled={!user || loading || addingId === item.id}
                title={!user && !loading ? 'Sign in required to add items' : ''}
                className={`w-8 h-8 rounded-full flex items-center justify-center active:scale-90 transition-all duration-150 flex-shrink-0 disabled:cursor-not-allowed ${
                  !user || loading ? 'bg-[#E8DDD0] text-[#9B9B9B]' : 'bg-[#2D5016] text-white hover:bg-[#3D6B1F]'
                }`}
                type="button"
                aria-label={`Add ${item.name} to cart`}
              >
                {addingId === item.id ? (
                  <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Plus size={14} />
                )}
              </button>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}