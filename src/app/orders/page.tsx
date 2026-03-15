'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Clock, ChevronRight, ShoppingBag, AlertCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import FoodioTopbar from '@/components/FoodioTopbar';
import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';
import AppImage from '@/components/ui/AppImage';

type OrderStatus = 'Pending' | 'Preparing' | 'Ready' | 'Completed' | 'Cancelled';

type OrderItem = {
  id: string;
  order_id: string;
  menu_item_id: string;
  menu_item_name: string;
  menu_item_image: string;
  quantity: number;
  unit_price: number;
  total_price: number;
};

type Order = {
  id: string;
  order_number: string;
  status: OrderStatus;
  subtotal: number;
  delivery_fee: number;
  total: number;
  estimated_time: string;
  created_at: string;
  updated_at: string;
  order_items?: OrderItem[];
};

const STATUS_COLORS: Record<OrderStatus, string> = {
  Pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  Preparing: 'bg-blue-100 text-blue-800 border-blue-300',
  Ready: 'bg-purple-100 text-purple-800 border-purple-300',
  Completed: 'bg-green-100 text-green-800 border-green-300',
  Cancelled: 'bg-red-100 text-red-800 border-red-300',
};

const STATUS_ICONS: Record<OrderStatus, React.ReactNode> = {
  Pending: <Clock size={16} />,
  Preparing: <Loader2 size={16} className="animate-spin" />,
  Ready: <ShoppingBag size={16} />,
  Completed: <span>✓</span>,
  Cancelled: <AlertCircle size={16} />,
};

export default function OrdersPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const supabase = createClient();

  // Redirect if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/sign-up-login-screen');
    }
  }, [user, authLoading, router]);

  // Fetch orders with real-time subscription
  useEffect(() => {
    if (!user) return;

    const fetchOrders = async () => {
      try {
        const { data, error } = await supabase
          .from('orders')
          .select(
            `
            id,
            order_number,
            status,
            subtotal,
            delivery_fee,
            total,
            estimated_time,
            created_at,
            updated_at,
            order_items (
              id,
              order_id,
              menu_item_id,
              menu_item_name,
              menu_item_image,
              quantity,
              unit_price,
              total_price
            )
          `
          )
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setOrders((data as Order[]) || []);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
        toast.error('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();

    // Subscribe to real-time updates
    const channel = supabase
      .channel(`orders:${user.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'orders',
          filter: `user_id=eq.${user.id}`,
        },
        async (payload) => {
          if (payload.eventType === 'UPDATE') {
            setOrders((prev) =>
              prev.map((order) =>
                order.id === payload.new.id
                  ? {
                      ...order,
                      status: payload.new.status as OrderStatus,
                      updated_at: payload.new.updated_at,
                    }
                  : order
              )
            );
          } else if (payload.eventType === 'INSERT') {
            // Fetch the new order with its items
            const { data } = await supabase
              .from('orders')
              .select(
                `
                id,
                order_number,
                status,
                subtotal,
                delivery_fee,
                total,
                estimated_time,
                created_at,
                updated_at,
                order_items (
                  id,
                  order_id,
                  menu_item_id,
                  menu_item_name,
                  menu_item_image,
                  quantity,
                  unit_price,
                  total_price
                )
              `
              )
              .eq('id', payload.new.id)
              .single();
            if (data) {
              setOrders((prev) => [data as Order, ...prev]);
            }
          }
        }
      )
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, [user, supabase]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-cream">
        <FoodioTopbar />
        <main className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 size={32} className="animate-spin text-[#2D5016] mx-auto mb-4" />
            <p className="text-[#6B6B6B]">Loading your orders...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <FoodioTopbar />
      <main className="px-4 sm:px-6 lg:px-8 xl:px-10 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-700 text-[#1C1C1C] mb-2">Your Orders</h1>
            <p className="text-sm text-[#9B9B9B]">
              {orders.length === 0
                ? 'No orders yet. Start ordering to see your history here!'
                : `${orders.length} order${orders.length !== 1 ? 's' : ''} total`}
            </p>
          </div>

          {/* Orders List */}
          {orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-2xl border border-[#E8DDD0]">
              <div className="w-16 h-16 rounded-full bg-[#EBF2E3] flex items-center justify-center mb-4 text-3xl">
                🍽️
              </div>
              <h2 className="text-lg font-600 text-[#1C1C1C] mb-1">No orders yet</h2>
              <p className="text-sm text-[#9B9B9B] mb-6 max-w-xs">
                Once you place an order, it will appear here with real-time status updates.
              </p>
              <button
                onClick={() => router.push('/homepage')}
                className="btn-primary flex items-center gap-2"
              >
                Browse Menu
                <ChevronRight size={16} />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl border border-[#E8DDD0] overflow-hidden hover:shadow-card-hover transition-all duration-200"
                >
                  {/* Order Header */}
                  <button
                    onClick={() =>
                      setExpandedOrderId(
                        expandedOrderId === order.id ? null : order.id
                      )
                    }
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#F9F7F3] transition-colors"
                  >
                    <div className="flex items-start justify-between flex-1 gap-4">
                      <div className="text-left">
                        <div className="flex items-center gap-3 mb-2">
                          <p className="text-sm font-700 text-[#1C1C1C]">
                            {order.order_number}
                          </p>
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-600 border ${
                              STATUS_COLORS[order.status]
                            }`}
                          >
                            {STATUS_ICONS[order.status]}
                            {order.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#9B9B9B]">
                          {new Date(order.created_at).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-700 text-[#1C1C1C]">
                          ${order.total.toFixed(2)}
                        </p>
                        <p className="text-xs text-[#9B9B9B]">
                          {order.order_items?.length || 0} item
                          {(order.order_items?.length || 0) === 1 ? '' : 's'}
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      size={20}
                      className={`text-[#9B9B9B] transition-transform duration-200 ${
                        expandedOrderId === order.id ? 'rotate-90' : ''
                      }`}
                    />
                  </button>

                  {/* Order Details (Expanded) */}
                  {expandedOrderId === order.id && (
                    <div className="border-t border-[#E8DDD0] bg-[#FEFDFB] px-6 py-4">
                      {/* Order Items */}
                      <div className="mb-4">
                        <h3 className="text-xs font-600 text-[#1C1C1C] uppercase tracking-wide mb-3">
                          Items
                        </h3>
                        <div className="space-y-3">
                          {order.order_items?.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center gap-3"
                            >
                              <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-[#E8DDD0]">
                                <AppImage
                                  src={item.menu_item_image}
                                  alt={item.menu_item_name}
                                  fill
                                  className="object-cover"
                                  sizes="48px"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-600 text-[#1C1C1C] truncate">
                                  {item.menu_item_name}
                                </p>
                                <p className="text-xs text-[#9B9B9B]">
                                  {item.quantity}× ${item.unit_price.toFixed(2)}
                                </p>
                              </div>
                              <p className="text-sm font-600 text-[#1C1C1C] whitespace-nowrap">
                                ${item.total_price.toFixed(2)}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Order Summary */}
                      <div className="border-t border-[#E8DDD0] pt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-[#6B6B6B]">Subtotal</span>
                          <span className="text-[#1C1C1C] font-600">
                            ${order.subtotal.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-[#6B6B6B]">Delivery</span>
                          <span className="text-[#1C1C1C] font-600">
                            ${order.delivery_fee.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm border-t border-[#E8DDD0] pt-2 mt-2">
                          <span className="font-600 text-[#1C1C1C]">Total</span>
                          <span className="font-700 text-[#2D5016] text-base">
                            ${order.total.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* ETA */}
                      {order.status !== 'Completed' && order.status !== 'Cancelled' && (
                        <div className="mt-4 p-3 rounded-lg bg-[#EBF2E3] text-sm text-[#2D5016] font-500 flex items-center gap-2">
                          <Clock size={16} />
                          Ready in: <span className="font-700">{order.estimated_time}</span>
                        </div>
                      )}

                      {order.status === 'Completed' && (
                        <div className="mt-4 p-3 rounded-lg bg-green-100 text-sm text-green-800 font-500 flex items-center gap-2">
                          ✓ Order completed at{' '}
                          {new Date(order.updated_at).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E8DDD0] bg-white mt-8">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">🍽️</span>
              <span className="font-700 text-[#2D5016]">Foodio</span>
              <span className="text-[#9B9B9B] text-sm ml-1">
                Fresh food, made with love
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
