'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Minus, Plus, ShoppingCart, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { MenuItem } from '@/lib/mockData';
import { addToCart } from '@/lib/cartStore';
import { useAuth } from '@/contexts/AuthContext';

type Props = {
  item: MenuItem;
};

export default function AddToCartSection({ item }: Readonly<Props>) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const handleQuantityChange = (delta: number) => {
    setQuantity(prev => Math.max(1, Math.min(10, prev + delta)));
  };

  const getButtonContent = () => {
    if (!user && !loading) {
      return 'Sign in to order';
    }
    if (adding) {
      return (
        <>
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Adding to cart…
        </>
      );
    }
    if (addedSuccess) {
      return <>✓ Added to cart!</>;
    }
    const isAvailable = item.available;
    if (!isAvailable) {
      return 'Currently Unavailable';
    }
    return (
      <>
        <ShoppingCart size={18} />
        Add to Cart · ${lineTotal.toFixed(2)}
      </>
    );
  };

  const handleAddToCart = async () => {
    if (loading || !user || !item.available) return;

    setAdding(true);
    // Backend integration point: validate item availability + price via API before adding
    await new Promise(r => setTimeout(r, 500));
    addToCart(item, quantity);
    if (globalThis.window) {
      globalThis.window.dispatchEvent(new Event('foodio:cart-updated'));
    }
    setAdding(false);
    setAddedSuccess(true);
    toast.success(`${quantity}× ${item.name} added to cart`, {
      description: `$${(item.price * quantity).toFixed(2)} total`,
      action: {
        label: 'View Cart',
        onClick: () => {
          if (globalThis.window) {
            globalThis.window.dispatchEvent(new CustomEvent('foodio:open-cart'));
          }
        },
      },
    });
    setTimeout(() => setAddedSuccess(false), 3000);
  };

  const lineTotal = item.price * quantity;
  const isItemAvailable = item.available;
  const shouldShowButton = !loading;

  const getButtonStyle = () => {
    if (loading || !user) {
      return 'bg-[#E8DDD0] text-[#9B9B9B] cursor-not-allowed';
    }
    if (addedSuccess) {
      return 'bg-green-500 text-white';
    }
    if (!isItemAvailable) {
      return 'bg-[#E8DDD0] text-[#9B9B9B]';
    }
    return 'bg-[#2D5016] text-white hover:bg-[#3D6B1F]';
  };

  return (
    <>
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pb-12">
        <div className="max-w-xl">
          <div className="bg-white rounded-3xl border border-[#E8DDD0] p-6 shadow-card">
            <h3 className="text-base font-700 text-[#1C1C1C] mb-4">Add to your order</h3>

            {/* Quantity selector */}
            <div className="flex items-center justify-between mb-5">
              <span className="text-sm font-500 text-[#6B6B6B]">Quantity</span>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="quantity-btn bg-[#F5F0E8] text-[#1C1C1C] hover:bg-[#E8DDD0] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Minus size={14} />
                </button>
                <span className="text-lg font-700 text-[#1C1C1C] tabular-nums w-6 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= 10}
                  className="quantity-btn bg-[#2D5016] text-white hover:bg-[#3D6B1F] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Price breakdown */}
            {quantity > 1 && (
              <div className="bg-[#F5F0E8] rounded-xl px-4 py-3 mb-4">
                <div className="flex justify-between text-sm text-[#6B6B6B]">
                  <span>${item.price.toFixed(2)} × {quantity}</span>
                  <span className="font-700 text-[#2D5016] tabular-nums">${lineTotal.toFixed(2)}</span>
                </div>
              </div>
            )}

            {/* Add to cart button */}
            <button
              onClick={handleAddToCart}
              disabled={!isItemAvailable || adding || loading || !user}
              title={!user && !loading ? 'Sign in required to add items' : ''}
              className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-700 text-base transition-all duration-150 active:scale-[0.98] disabled:cursor-not-allowed ${getButtonStyle()}`}
            >
              {shouldShowButton && getButtonContent()}
            </button>

            {/* View order CTA (secondary) */}
            {addedSuccess && (
              <button
                onClick={() => router.push('/homepage')}
                className="w-full mt-3 flex items-center justify-center gap-2 py-3 rounded-2xl font-600 text-sm text-[#2D5016] bg-[#EBF2E3] hover:bg-[#D9EAC8] transition-colors"
              >
                Continue browsing
                <ArrowRight size={14} />
              </button>
            )}

            {!isItemAvailable && (
              <p className="text-xs text-center text-[#9B9B9B] mt-3">
                This item is temporarily unavailable. Check back soon.
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}