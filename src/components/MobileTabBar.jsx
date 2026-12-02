import React from 'react';
import { Home, Store, Heart, ShoppingBag, User } from 'lucide-react';


export default function MobileTabBar({
  currentPage,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
}) {
  const items = [
    { id: 'home', label: 'Home', icon: Home, action: () => onNavigate('home') },
    { id: 'shop', label: 'Shop', icon: Store, action: () => onNavigate('shop') },
    {
      id: 'wishlist',
      label: 'Saved',
      icon: Heart,
      badge: wishlistCount,
      action: onOpenWishlist,
    },
    {
      id: 'bag',
      label: 'Bag',
      icon: ShoppingBag,
      badge: cartCount,
      action: onOpenCart,
    },
    {
      id: 'admin',
      label: 'Admin',
      icon: User,
      action: () => onNavigate('auth'),
    },
  ];

  return (
    <nav className="md:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-[#241712]/84 backdrop-blur-2xl border border-[#E8D5B7]/25 px-2 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.65)]">
      <div className="grid grid-cols-5 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.action}
              className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl transition-all active:scale-95 ${
                isActive
                  ? 'bg-gradient-to-b from-[#D97436]/90 to-[#9A4216]/90 text-white border border-[#F3E5CE]/35 shadow-md'
                  : 'text-[#D8BC8E]/80 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px] font-medium mt-0.5">{item.label}</span>
              {item.badge > 0 && (
                <span className="absolute top-0.5 right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#C86428] text-[9px] font-bold text-white flex items-center justify-center border border-[#F3E5CE]/40">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
