'use client';

import { useState, useEffect, useCallback } from 'react';
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight, Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  getCart,
  updateCartQuantity,
  removeFromCart,
  getCartTotal,
  getCartCount,
  clearCart,
  CartItem,
} from '@/lib/cartStore';
import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CartDrawer({ open, onClose }: Props) {
  const router = useRouter();
  const { user } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [placingOrder, setPlacingOrder] = useState(false);

  const refreshCart = useCallback(() => {
    setCart(getCart());
  }, []);

  useEffect(() => {
    refreshCart();
    window.addEventListener('foodio:cart-updated', refreshCart);
    return () => window.removeEventListener('foodio:cart-updated', refreshCart);
  }, [refreshCart, open]);

  const handleQuantityChange = (itemId: string, delta: number) => {
    const current = cart.find(c => c.menuItem.id === itemId);
    if (!current) return;
    const next = current.quantity + delta;
    const updated = updateCartQuantity(itemId, next);
    setCart(updated);
    window.dispatchEvent(new Event('foodio:cart-updated'));
  };

  const handleRemove = (itemId: string, name: string) => {
    const updated = removeFromCart(itemId);
    setCart(updated);
    window.dispatchEvent(new Event('foodio:cart-updated'));
    toast.success(`Removed ${name} from cart`);
  };

  const handlePlaceOrder = async () => {
    if (!user) {
      onClose();
      router.push('/sign-up-login-screen');
      return;
    }

    setPlacingOrder(true);
    try {
      const supabase = createClient();
      const currentCart = getCart();
      const subtotal = getCartTotal(currentCart);
      const deliveryFee = 2.99;
      const total = subtotal + deliveryFee;
      const orderNumber = `FDO-${Math.floor(Math.random() * 90000) + 10000}`;

      // Insert order
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          order_number: orderNumber,
          status: 'Pending',
          subtotal,
          delivery_fee: deliveryFee,
          total,
          estimated_time: '20-25 min',
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Insert order items
      const orderItems = currentCart.map(item => ({
        order_id: order.id,
        menu_item_id: item.menuItem.id,
        menu_item_name: item.menuItem.name,
        menu_item_image: item.menuItem.image,
        quantity: item.quantity,
        unit_price: item.menuItem.price,
        total_price: item.menuItem.price * item.quantity,
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
      if (itemsError) throw itemsError;

      clearCart();
      setCart([]);
      window.dispatchEvent(new Event('foodio:cart-updated'));
      onClose();
      toast.success(`Order ${orderNumber} placed! Estimated 20–25 min.`, { duration: 5000 });
    } catch (err: any) {
      toast.error(err?.message || 'Failed to place order. Please try again.');
    } finally {
      setPlacingOrder(false);
    }
  };

  const total = getCartTotal(cart);
  const count = getCartCount(cart);
  const deliveryFee = total > 0 ? 2.99 : 0;
  const grandTotal = total + deliveryFee;

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 animate-fade-in"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 flex flex-col transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ boxShadow: '-4px 0 24px rgba(0,0,0,0.10)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8DDD0]">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-[#2D5016]" />
            <h2 className="text-lg font-700 text-[#1C1C1C]">Your Cart</h2>
            {count > 0 && (
              <span className="bg-[#EBF2E3] text-[#2D5016] text-xs font-600 px-2 py-0.5 rounded-full tabular-nums">
                {count} item{count !== 1 ? 's' : ''}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F5F0E8] transition-colors"
          >
            <X size={18} className="text-[#6B6B6B]" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-6 py-12 text-center">
              <div className="w-20 h-20 rounded-full bg-[#EBF2E3] flex items-center justify-center mb-4">
                <ShoppingBag size={32} className="text-[#2D5016]/50" />
              </div>
              <h3 className="text-base font-600 text-[#1C1C1C] mb-1">Your cart is empty</h3>
              <p className="text-sm text-[#9B9B9B] mb-6">
                Browse our menu and add something delicious to get started.
              </p>
              <button onClick={onClose} className="btn-primary text-sm">
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="p-4 flex flex-col gap-3">
              {cart.map(item => (
                <div
                  key={item.menuItem.id}
                  className="flex gap-3 bg-[#FAFAFA] rounded-2xl p-3 border border-[#E8DDD0]"
                >
                  <img
                    src={item.menuItem.image}
                    alt={item.menuItem.name}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&h=100&fit=crop';
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-600 text-[#1C1C1C] truncate">{item.menuItem.name}</p>
                    <p className="text-xs text-[#9B9B9B] mb-2">{item.menuItem.category}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleQuantityChange(item.menuItem.id, -1)}
                          className="quantity-btn bg-white border border-[#E8DDD0] text-[#2D5016] hover:bg-[#EBF2E3] w-7 h-7 text-base"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-6 text-center text-sm font-700 tabular-nums">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.menuItem.id, 1)}
                          className="quantity-btn bg-[#2D5016] text-white hover:bg-[#3D6B1F] w-7 h-7 text-base"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-700 text-[#2D5016] tabular-nums">
                          ${(item.menuItem.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => handleRemove(item.menuItem.id, item.menuItem.name)}
                          className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-red-50 text-[#9B9B9B] hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Estimated time note */}
              <div className="flex items-center gap-2 bg-[#FEF3DC] rounded-xl px-3 py-2.5">
                <Clock size={14} className="text-[#F4A623] flex-shrink-0" />
                <p className="text-xs text-[#6B6B6B]">Estimated preparation: <span className="font-600 text-[#1C1C1C]">20–30 min</span></p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#E8DDD0] p-5 space-y-3">
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-[#6B6B6B]">
                <span>Subtotal</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-[#6B6B6B]">
                <span>Delivery fee</span>
                <span className="tabular-nums">${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-700 text-[#1C1C1C] pt-2 border-t border-[#E8DDD0]">
                <span>Total</span>
                <span className="tabular-nums">${grandTotal.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={handlePlaceOrder}
              disabled={placingOrder}
              className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 disabled:opacity-70"
            >
              {placingOrder ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Placing Order…
                </>
              ) : (
                <>
                  Place Order · ${grandTotal.toFixed(2)}
                  <ArrowRight size={16} />
                </>
              )}
            </button>
            <p className="text-xs text-center text-[#9B9B9B]">
              By placing your order you agree to our{' '}
              <a href="#" className="text-[#2D5016] hover:underline">Terms of Service</a>
            </p>
          </div>
        )}
      </div>
    </>
  );
}