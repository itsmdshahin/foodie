'use client';

import { useRouter } from 'next/navigation';
import { Star, Plus } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { MenuItem } from '@/lib/mockData';
import { addToCart } from '@/lib/cartStore';
import AppImage from '@/components/ui/AppImage';
import { useAuth } from '@/contexts/AuthContext';


type Props = {
  items: MenuItem[];
};

export default function RelatedItems({ items }: Props) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [addingId, setAddingId] = useState<string | null>(null);

  if (items.length === 0) return null;

  const handleAdd = async (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    if (!user || loading) return;
    setAddingId(item.id);
    await new Promise(r => setTimeout(r, 400));
    addToCart(item, 1);
    window.dispatchEvent(new Event('foodio:cart-updated'));
    setAddingId(null);
    toast.success(`${item.name} added to cart`);
  };

  return (
    <section className="px-4 sm:px-6 lg:px-8 xl:px-10 py-10 border-t border-[#E8DDD0] bg-[#F9F4EC]">
      <div className="max-w-screen-2xl mx-auto">
        <h2 className="text-xl font-700 text-[#1C1C1C] mb-5">More from this category</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4">
          {items.map(item => (
            <div
              key={item.id}
              onClick={() => router.push(`/menu-detail?id=${item.id}`)}
              className="card-food group flex flex-col overflow-hidden"
            >
              <div className="pt-5 px-5 flex justify-center">
                <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-[#F5F0E8] group-hover:border-[#EBF2E3] transition-colors">
                  <AppImage
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="112px"
                  />
                </div>
              </div>
              <div className="px-4 pb-4 pt-3 flex-1 flex flex-col">
                <p className="text-xs text-[#9B9B9B] mb-1">{item.category}</p>
                <p className="text-sm font-700 text-[#1C1C1C] line-clamp-2 group-hover:text-[#2D5016] transition-colors mb-2 leading-snug">
                  {item.name}
                </p>
                <div className="flex items-center gap-1 mb-3">
                  <Star size={11} className="text-[#F4A623] fill-[#F4A623]" />
                  <span className="text-xs font-600 text-[#1C1C1C]">{item.rating}</span>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-sm font-800 text-[#2D5016] tabular-nums">${item.price.toFixed(2)}</span>
                  <button
                    onClick={(e) => handleAdd(e, item)}
                    disabled={!item.available || !user || loading || addingId === item.id}
                    title={!user && !loading ? 'Sign in required to add items' : ''}
                    className="w-8 h-8 rounded-full flex items-center justify-center active:scale-90 transition-all disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: !user || loading ? '#E8DDD0' : item.available ? '#2D5016' : '#E8DDD0',
                      color: !user || loading ? '#9B9B9B' : item.available ? 'white' : '#9B9B9B'
                    }}
                  >
                    {addingId === item.id ? (
                      <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Plus size={13} />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}