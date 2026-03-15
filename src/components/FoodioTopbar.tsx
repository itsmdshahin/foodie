'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { ShoppingCart, User, LogOut, Menu, X, ChevronDown, LayoutDashboard, ShoppingBag } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';
import { getCart, getCartCount } from '@/lib/cartStore';
import { useAuth } from '@/contexts/AuthContext';
import CartDrawer from './CartDrawer';

export default function FoodioTopbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, profile, signOut, isAdmin, loading } = useAuth();
  const [cartCount, setCartCount] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const refresh = () => {
      setCartCount(getCartCount(getCart()));
    };
    refresh();
    window.addEventListener('storage', refresh);
    window.addEventListener('foodio:cart-updated', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('foodio:cart-updated', refresh);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await signOut();
      setUserMenuOpen(false);
      router.push('/homepage');
    } catch {
      router.push('/homepage');
    }
  };

  const displayName = profile?.full_name || user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User';
  const displayEmail = user?.email || '';
  const adminUser = !loading && user && isAdmin();

  const navLinks = [
    { label: 'Menu', href: '/homepage' },
    { label: 'About', href: '/homepage#about' },
    { label: 'Track Order', href: '/homepage#track' },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm border-b border-[#E8DDD0]" style={{ boxShadow: '0 1px 0 #E8DDD0' }}>
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/homepage" className="flex items-center gap-2 flex-shrink-0">
              <AppLogo size={36} />
              <span className="font-display text-xl font-700 text-[#2D5016] tracking-tight hidden sm:block">
                Foodio
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-150 ${
                    isActive(link.href)
                      ? 'bg-[#EBF2E3] text-[#2D5016]'
                      : 'text-[#6B6B6B] hover:text-[#2D5016] hover:bg-[#EBF2E3]/60'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {adminUser && (
                <Link
                  href="/admin"
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-150 ${
                    pathname === '/admin' ?'bg-[#EBF2E3] text-[#2D5016]' :'text-[#6B6B6B] hover:text-[#2D5016] hover:bg-[#EBF2E3]/60'
                  }`}
                >
                  Admin
                </Link>
              )}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Cart Button */}
              <button
                onClick={() => setCartOpen(true)}
                className="relative flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-150 hover:bg-[#EBF2E3] active:scale-95"
                aria-label={`Open cart — ${cartCount} items`}
              >
                <ShoppingCart size={20} className="text-[#2D5016]" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-[#F4A623] text-[#1C1C1C] text-[10px] font-bold rounded-full flex items-center justify-center px-1 tabular-nums">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
                <span className="hidden sm:block text-sm font-medium text-[#2D5016]">Cart</span>
              </button>

              {/* Auth */}
              {!loading && user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-[#EBF2E3] transition-all duration-150"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#2D5016] flex items-center justify-center text-white text-xs font-bold">
                      {displayName.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden sm:block text-sm font-medium text-[#1C1C1C] max-w-[100px] truncate">
                      {displayName.split(' ')[0]}
                    </span>
                    <ChevronDown size={14} className={`text-[#6B6B6B] transition-transform duration-150 ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {userMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                      <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl border border-[#E8DDD0] shadow-modal z-20 animate-fade-in overflow-hidden">
                        <div className="px-4 py-3 border-b border-[#E8DDD0]">
                          <p className="text-sm font-semibold text-[#1C1C1C] truncate">{displayName}</p>
                          <p className="text-xs text-[#9B9B9B] truncate">{displayEmail}</p>
                          {adminUser && (
                            <span className="inline-block mt-1 text-[10px] font-600 bg-[#EBF2E3] text-[#2D5016] px-2 py-0.5 rounded-full">Admin</span>
                          )}
                        </div>
                        <div className="p-1.5 space-y-0.5">
                          <Link
                            href="/orders"
                            onClick={() => setUserMenuOpen(false)}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#2D5016] hover:bg-[#EBF2E3] transition-colors duration-150"
                          >
                            <ShoppingBag size={15} />
                            Your Orders
                          </Link>
                          {adminUser && (
                            <Link
                              href="/admin"
                              onClick={() => setUserMenuOpen(false)}
                              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#2D5016] hover:bg-[#EBF2E3] transition-colors duration-150"
                            >
                              <LayoutDashboard size={15} />
                              Admin Dashboard
                            </Link>
                          )}
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-600 hover:bg-red-50 transition-colors duration-150"
                          >
                            <LogOut size={15} />
                            Sign out
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : !loading ? (
                <Link
                  href="/sign-up-login-screen"
                  className="btn-primary text-sm px-4 py-2 hidden sm:flex items-center gap-1.5"
                >
                  <User size={15} />
                  Sign in
                </Link>
              ) : null}

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-full hover:bg-[#EBF2E3] transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={20} className="text-[#1C1C1C]" /> : <Menu size={20} className="text-[#1C1C1C]" />}
              </button>
            </div>
          </div>

          {/* Mobile Nav Dropdown */}
          {mobileOpen && (
            <div className="md:hidden border-t border-[#E8DDD0] py-3 animate-fade-in">
              <nav className="flex flex-col gap-1">
                {navLinks.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive(link.href)
                        ? 'bg-[#EBF2E3] text-[#2D5016]'
                        : 'text-[#6B6B6B] hover:bg-[#EBF2E3]/60 hover:text-[#2D5016]'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                {adminUser && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#6B6B6B] hover:bg-[#EBF2E3]/60 hover:text-[#2D5016] transition-colors"
                  >
                    Admin Dashboard
                  </Link>
                )}
                {!user && (
                  <Link
                    href="/sign-up-login-screen"
                    onClick={() => setMobileOpen(false)}
                    className="mt-2 btn-primary text-sm flex items-center justify-center gap-1.5"
                  >
                    <User size={15} />
                    Sign in
                  </Link>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}