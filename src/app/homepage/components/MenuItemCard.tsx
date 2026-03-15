'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, Clock, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { MenuItem } from '@/lib/mockData';
import { addToCart } from '@/lib/cartStore';
import { useAuth } from '@/contexts/AuthContext';
import AppImage from '@/components/ui/AppImage';

type Props = {
  item: MenuItem;
};

export default function MenuItemCard({ item }: Readonly<Props>) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [adding, setAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      onLoginRequired();
      return;
    }
    if (!item.available) return;

    setAdding(true);
    await new Promise(r => setTimeout(r, 400));
    addToCart(item, 1);
    if (globalThis.window) {
      globalThis.window.dispatchEvent(new Event('foodio:cart-updated'));
    }
    setAdding(false);
    setJustAdded(true);
    toast.success(`${item.name} added to cart`, {
      description: `$${item.price.toFixed(2)}`,
    });
    setTimeout(() => setJustAdded(false), 2000);
  };

  const handleCardClick = () => {
    router.push(`/menu-detail?id=${item.id}`);
  };

  const itemOpacity = item.available ? 'opacity-100' : 'opacity-70';
  
  const getButtonStyle = () => {
    if (loading || !user) {
      return 'bg-[#E8DDD0] text-[#9B9B9B] cursor-not-allowed';
    }
    if (justAdded) {
      return 'bg-green-500 text-white';
    }
    if (!item.available) {
      return 'bg-[#E8DDD0] text-[#9B9B9B]';
    }
    return 'bg-[#2D5016] text-white hover:bg-[#3D6B1F]';
  };

  const getButtonContent = () => {
    if (adding) {
      return <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />;
    }
    if (justAdded) {
      return <span className="text-xs font-bold">✓</span>;
    }
    return <Plus size={16} />;
  };

  return (
    <button
      onClick={handleCardClick}
      className={`card-food group flex flex-col overflow-hidden transition-all duration-200 cursor-pointer w-full text-left ${itemOpacity}`}
    >
      {/* Image container — circular style per Figma */}
      <div className="relative pt-6 px-6 flex justify-center">
        <div className="relative w-36 h-36 rounded-full overflow-hidden border-4 border-[#F5F0E8] group-hover:border-[#EBF2E3] transition-colors duration-200 shadow-card">
          <AppImage
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 144px, 144px"
          />
          {item.available === false && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
              <span className="text-xs font-600 text-[#6B6B6B] bg-white/90 px-2 py-1 rounded-full">
                Unavailable
              </span>
            </div>
          )}
        </div>

        {/* Popular badge */}
        {item.popular && item.available && (
          <div className="absolute top-4 right-4 bg-[#F4A623] text-[#1C1C1C] text-[10px] font-700 px-2 py-0.5 rounded-full">
            Popular
          </div>
        )}

        {/* Discount badge */}
        {item.originalPrice && item.available && (
          <div className="absolute top-4 left-4 bg-[#2D5016] text-white text-[10px] font-700 px-2 py-0.5 rounded-full">
            -{Math.round((1 - item.price / item.originalPrice) * 100)}%
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 px-4 pb-4 pt-3">
        {/* Category */}
        <span className="text-xs text-[#9B9B9B] font-500 mb-1">{item.category}</span>

        {/* Name */}
        <h3 className="text-sm font-700 text-[#1C1C1C] leading-snug mb-1 line-clamp-2 group-hover:text-[#2D5016] transition-colors">
          {item.name}
        </h3>

        {/* Rating + prep time */}
        <div className="flex items-center gap-3 mb-3">
          <div className="flex items-center gap-1">
            <Star size={11} className="text-[#F4A623] fill-[#F4A623]" />
            <span className="text-xs font-600 text-[#1C1C1C] tabular-nums">{item.rating}</span>
            <span className="text-xs text-[#9B9B9B] tabular-nums">({item.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={11} className="text-[#9B9B9B]" />
            <span className="text-xs text-[#9B9B9B]">{item.prepTime}</span>
          </div>
        </div>

        {/* Price + Add button */}
        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-base font-800 text-[#2D5016] tabular-nums">${item.price.toFixed(2)}</span>
            {item.originalPrice && (
              <span className="text-xs text-[#9B9B9B] line-through ml-1.5 tabular-nums">${item.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={loading || !user || item.available === false || adding}
            title={!user && !loading ? 'Sign in required to add items' : ''}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-150 active:scale-90 disabled:cursor-not-allowed ${getButtonStyle()}`}
            aria-label={`Add ${item.name} to cart`}
            type="button"
          >
            {getButtonContent()}
          </button>
        </div>
      </div>
    </button>
  );
}