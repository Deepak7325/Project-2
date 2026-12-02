import React from 'react';
import { ShoppingBag, Heart, Search, X, Sparkles, User, LogOut, LayoutDashboard } from 'lucide-react';
import GlassButton from './GlassButton';

export default function Navbar({
  currentPage,
  onNavigate,
  cartCount,
  wishlistCount,
  currentUser,
  onOpenCart,
  onOpenWishlist,
  onLogout,
  showSearch,
  setShowSearch,
  searchQuery,
  setSearchQuery,
}) {
  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4">
      <div className="max-w-7xl mx-auto rounded-2xl bg-[#261913]/72 backdrop-blur-2xl border border-[#E8D5B7]/22 shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between px-3.5 sm:px-6 h-16">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <span
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F3E5CE] via-[#C86428] to-[#5E3A28] flex items-center justify-center border border-[#F3E5CE]/45"
              style={{
                boxShadow:
                  'inset 0 1px 1px rgba(255,255,255,0.5), 0 4px 12px rgba(200,100,40,0.35)',
              }}
            >
              <Sparkles className="w-4 h-4 text-[#1C120E]" />
            </span>
            <div>
              <span className="block text-[15px] sm:text-lg font-semibold tracking-[0.26em] text-[#FAF3E8] leading-none">
                Being
              </span>
              <span className="block text-[17px] tracking-[0.24em] text-[#D8BC8E]/80 uppercase mt-0.5">
                Besharam
              </span>
            </div>
          </button>

         
          <div className="flex items-center gap-2">
            <GlassButton
              variant="mocha"
              size="icon"
              ariaLabel="Toggle search"
              onClick={() => {
                setShowSearch((s) => !s);
                if (currentPage !== 'shop') onNavigate('shop');
              }}
            >
              <Search className="w-4 h-4 text-[#E8D5B7]" />
            </GlassButton>

            <div className="relative hidden sm:block">
              <GlassButton
                variant="mocha"
                size="icon"
                ariaLabel="Open wishlist"
                onClick={onOpenWishlist}
              >
                <Heart className="w-4 h-4 text-[#E8D5B7]" />
              </GlassButton>
              {wishlistCount > 0 && (
                <span className="pointer-events-none absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C86428] text-[10px] font-semibold text-white flex items-center justify-center shadow">
                  {wishlistCount}
                </span>
              )}
            </div>

            {currentUser ? (
              <div className="hidden sm:flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-xl bg-[#1A110D]/60 border border-[#E8D5B7]/20 text-xs text-[#F3E5CE]">
                  {currentUser.name.split(' ')[0]}
                </span>
                <GlassButton
                  variant="mocha"
                  size="icon"
                  ariaLabel="Sign out"
                  onClick={onLogout}
                >
                  <LogOut className="w-4 h-4 text-[#E8D5B7]" />
                </GlassButton>
              </div>
            ) : (
              <GlassButton
                variant="champagne"
                size="sm"
                className="hidden sm:inline-flex"
                onClick={() => onNavigate('auth')}
              >
                <User className="w-3.5 h-3.5" />
                Sign In
              </GlassButton>
            )}

            <GlassButton
              variant="amber"
              size="sm"
              ariaLabel="Open shopping bag"
              onClick={onOpenCart}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="px-1.5 py-0.5 rounded-md bg-[#1C120E]/45 text-xs font-semibold">
                {cartCount}
              </span>
            </GlassButton>
          </div>
        </div>

        {showSearch && (
          <div className="px-3.5 sm:px-6 pb-4 pt-1 border-t border-[#E8D5B7]/12">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#D8BC8E]/70 absolute left-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 20+ pieces — coats, silk dresses, suede, bags..."
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8] placeholder-[#C8B6A2]/60 focus:outline-none focus:border-[#C86428]"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-[#C8B6A2] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
