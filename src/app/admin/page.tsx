'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { LayoutDashboard, ShoppingBag, Clock, CheckCircle2, ChefHat, XCircle, RefreshCw, Users, DollarSign, Bell } from 'lucide-react';
import FoodioTopbar from '@/components/FoodioTopbar';
import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';

type OrderStatus = 'Pending' | 'Preparing' | 'Ready' | 'Completed' | 'Cancelled';

type OrderItem = {
  id: string;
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
  placed_at: string;
  updated_at: string;
  user_id: string;
  user_profiles?: { full_name: string; email: string };
  order_items?: OrderItem[];
};

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  Pending: { label: 'Pending', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200', icon: <Clock size={14} /> },
  Preparing: { label: 'Preparing', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200', icon: <ChefHat size={14} /> },
  Ready: { label: 'Ready', color: 'text-green-700', bg: 'bg-green-50 border-green-200', icon: <CheckCircle2 size={14} /> },
  Completed: { label: 'Completed', color: 'text-[#2D5016]', bg: 'bg-[#EBF2E3] border-[#C8DFB0]', icon: <CheckCircle2 size={14} /> },
  Cancelled: { label: 'Cancelled', color: 'text-red-700', bg: 'bg-red-50 border-red-200', icon: <XCircle size={14} /> },
};

const STATUS_FLOW: Record<OrderStatus, OrderStatus | null> = {
  Pending: 'Preparing',
  Preparing: 'Ready',
  Ready: 'Completed',
  Completed: null,
  Cancelled: null,
};

export default function AdminDashboard() {
  const router = useRouter();
  const { user, isAdmin, loading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'All'>('All');
  const [updatingOrder, setUpdatingOrder] = useState<string | null>(null);
  const [newOrderIds, setNewOrderIds] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState<'orders' | 'menu'>('orders');

  const supabase = createClient();

  const fetchOrders = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          user_profiles (full_name, email),
          order_items (*)
        `)
        .order('placed_at', { ascending: false })
        .limit(100);

      if (error) throw error;
      setOrders((data as Order[]) || []);
    } catch (err) {
      console.error('Failed to load orders:', err);
      toast.error('Failed to load orders');
    } finally {
      setOrdersLoading(false);
    }
  }, []);

  // Auth guard
  useEffect(() => {
    if (!loading && (!user || !isAdmin())) {
      router.replace('/homepage');
    }
  }, [user, loading, isAdmin]);

  // Initial fetch
  useEffect(() => {
    if (user && isAdmin()) {
      fetchOrders();
    }
  }, [user, fetchOrders]);

  // Real-time subscription
  useEffect(() => {
    if (!user || !isAdmin()) return;

    const channel = supabase
      .channel('admin_orders_realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const newOrder = payload.new as Order;
            setNewOrderIds(prev => new Set([...prev, newOrder.id]));
            toast.success(`New order ${newOrder.order_number} received! 🍽️`, { duration: 4000 });
            fetchOrders();
            setTimeout(() => {
              setNewOrderIds(prev => {
                const next = new Set(prev);
                next.delete(newOrder.id);
                return next;
              });
            }, 5000);
          } else if (payload.eventType === 'UPDATE') {
            setOrders(prev =>
              prev.map(o => (o.id === payload.new.id ? { ...o, ...payload.new } : o))
            );
          } else if (payload.eventType === 'DELETE') {
            setOrders(prev => prev.filter(o => o.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, isAdmin]);

  const handleStatusUpdate = async (orderId: string, newStatus: OrderStatus) => {
    setUpdatingOrder(orderId);
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId);

      if (error) throw error;
      setOrders(prev => prev.map(o => (o.id === orderId ? { ...o, status: newStatus } : o)));
      toast.success(`Order updated to ${newStatus}`);
    } catch (err) {
      console.error('Failed to update order status:', err);
      toast.error('Failed to update order status');
    } finally {
      setUpdatingOrder(null);
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    await handleStatusUpdate(orderId, 'Cancelled');
  };

  // Stats
  const todayOrders = orders.filter(o => {
    const placed = new Date(o.placed_at);
    const today = new Date();
    return placed.toDateString() === today.toDateString();
  });

  const activeOrders = orders.filter(o => ['Pending', 'Preparing', 'Ready'].includes(o.status));
  const todayRevenue = todayOrders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + Number(o.total), 0);
  const uniqueCustomers = new Set(orders.map(o => o.user_id)).size;

  const filteredOrders = filterStatus === 'All' ? orders : orders.filter(o => o.status === filterStatus);

  if (loading || ordersLoading) {
    return (
      <div className="min-h-screen bg-cream">
        <FoodioTopbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-3 border-[#2D5016]/20 border-t-[#2D5016] rounded-full animate-spin" />
            <p className="text-sm text-[#9B9B9B]">Loading dashboard…</p>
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
              <LayoutDashboard size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-800 text-[#1C1C1C]">Admin Dashboard</h1>
              <p className="text-sm text-[#9B9B9B]">Real-time order management</p>
            </div>
          </div>
          <button
            onClick={fetchOrders}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#E8DDD0] bg-white text-sm font-500 text-[#6B6B6B] hover:bg-[#F5F0E8] transition-colors"
          >
            <RefreshCw size={14} />
            Refresh
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 mb-8 border-b border-[#E8DDD0]">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 font-600 text-sm border-b-2 transition-colors ${
              activeTab === 'orders'
                ? 'border-[#2D5016] text-[#2D5016]'
                : 'border-transparent text-[#9B9B9B] hover:text-[#6B6B6B]'
            }`}
          >
            Orders Management
          </button>
          <button
            onClick={() => router.push('/admin/menu')}
            className="px-6 py-3 font-600 text-sm border-b-2 border-transparent text-[#9B9B9B] hover:text-[#6B6B6B] transition-colors"
          >
            Menu Management
          </button>
        </div>

        {/* Orders Section */}
        {activeTab === 'orders' && (
          <>
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Today's Orders", value: todayOrders.length, icon: <ShoppingBag size={20} />, color: 'text-[#2D5016]', bg: 'bg-[#EBF2E3]' },
                { label: 'Active Orders', value: activeOrders.length, icon: <Bell size={20} />, color: 'text-amber-700', bg: 'bg-amber-50' },
                { label: "Today's Revenue", value: `$${todayRevenue.toFixed(2)}`, icon: <DollarSign size={20} />, color: 'text-blue-700', bg: 'bg-blue-50' },
                { label: 'Total Customers', value: uniqueCustomers, icon: <Users size={20} />, color: 'text-purple-700', bg: 'bg-purple-50' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-2xl border border-[#E8DDD0] p-5">
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3 ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <p className="text-2xl font-800 text-[#1C1C1C] tabular-nums">{stat.value}</p>
                  <p className="text-xs text-[#9B9B9B] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
              {(['All', 'Pending', 'Preparing', 'Ready', 'Completed', 'Cancelled'] as const).map(status => {
                const count = status === 'All' ? orders.length : orders.filter(o => o.status === status).length;
                return (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-500 whitespace-nowrap transition-all duration-150 border ${
                      filterStatus === status
                        ? 'bg-[#2D5016] text-white border-[#2D5016]'
                        : 'bg-white text-[#6B6B6B] border-[#E8DDD0] hover:border-[#2D5016]/30 hover:text-[#2D5016]'
                    }`}
                  >
                    {status}
                    <span className={`text-xs px-1.5 py-0.5 rounded-full tabular-nums ${filterStatus === status ? 'bg-white/20' : 'bg-[#F5F0E8]'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Orders List */}
            {filteredOrders.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E8DDD0] p-12 text-center">
                <ShoppingBag size={40} className="text-[#9B9B9B] mx-auto mb-3" />
                <p className="text-base font-600 text-[#1C1C1C]">No orders found</p>
                <p className="text-sm text-[#9B9B9B] mt-1">
                  {filterStatus === 'All' ? 'Orders will appear here in real-time.' : `No ${filterStatus} orders at the moment.`}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map(order => {
                  const statusCfg = STATUS_CONFIG[order.status];
                  const nextStatus = STATUS_FLOW[order.status];
                  const isNew = newOrderIds.has(order.id);
                  const isUpdating = updatingOrder === order.id;

                  return (
                    <div
                      key={order.id}
                      className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                        isNew ? 'border-[#2D5016] shadow-lg ring-2 ring-[#2D5016]/20' : 'border-[#E8DDD0]'
                      }`}
                    >
                      {isNew && (
                        <div className="bg-[#2D5016] text-white text-xs font-600 px-4 py-1.5 flex items-center gap-2">
                          <Bell size={12} />
                          New order just arrived!
                        </div>
                      )}
                      <div className="p-5">
                        {/* Order Header */}
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-base font-700 text-[#1C1C1C]">{order.order_number}</span>
                              <span className={`inline-flex items-center gap-1 text-xs font-600 px-2.5 py-1 rounded-full border ${statusCfg.bg} ${statusCfg.color}`}>
                                {statusCfg.icon}
                                {statusCfg.label}
                              </span>
                            </div>
                            <p className="text-sm text-[#6B6B6B]">
                              {order.user_profiles?.full_name || 'Customer'} · {order.user_profiles?.email || ''}
                            </p>
                            <p className="text-xs text-[#9B9B9B] mt-0.5">
                              {new Date(order.placed_at).toLocaleString('en-US', {
                                month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                              })}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-lg font-800 text-[#2D5016] tabular-nums">${Number(order.total).toFixed(2)}</p>
                            <p className="text-xs text-[#9B9B9B]">{order.order_items?.length || 0} item{(order.order_items?.length || 0) === 1 ? '' : 's'}</p>
                          </div>
                        </div>

                        {/* Order Items */}
                        {order.order_items && order.order_items.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {order.order_items.map(item => (
                              <div key={item.id} className="flex items-center gap-2 bg-[#F5F0E8] rounded-xl px-3 py-1.5">
                                <img
                                  src={item.menu_item_image}
                                  alt={item.menu_item_name}
                                  className="w-6 h-6 rounded-lg object-cover"
                                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=50&h=50&fit=crop'; }}
                                />
                                <span className="text-xs font-500 text-[#1C1C1C]">
                                  {item.quantity}× {item.menu_item_name}
                                </span>
                                <span className="text-xs text-[#9B9B9B] tabular-nums">${Number(item.total_price).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Actions */}
                        <div className="flex items-center gap-2 pt-3 border-t border-[#E8DDD0]">
                          {nextStatus && (
                            <button
                              onClick={() => handleStatusUpdate(order.id, nextStatus)}
                              disabled={isUpdating}
                              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2D5016] text-white text-sm font-600 hover:bg-[#3D6B1F] transition-colors disabled:opacity-60"
                            >
                              {isUpdating ? (
                                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              ) : (
                                STATUS_CONFIG[nextStatus].icon
                              )}
                              Mark as {nextStatus}
                            </button>
                          )}
                          {order.status !== 'Cancelled' && order.status !== 'Completed' && (
                            <button
                              onClick={() => handleCancelOrder(order.id)}
                              disabled={isUpdating}
                              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-red-200 text-red-600 text-sm font-500 hover:bg-red-50 transition-colors disabled:opacity-60"
                            >
                              <XCircle size={14} />
                              Cancel
                            </button>
                          )}
                          {!nextStatus && order.status !== 'Cancelled' && (
                            <span className="text-sm text-[#9B9B9B] italic">Order complete</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
