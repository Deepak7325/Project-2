import React, { useState, useMemo, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_ORDERS } from './data/products';
import useScrollY from './hooks/useScrollY';
import GlassButton from './components/GlassButton';
import Navbar from './components/Navbar';
import MobileTabBar from './components/MobileTabBar';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import AuthPage from './pages/AuthPage';
import AdminPage from './pages/AdminPage';

function loadSaved(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const scrollY = useScrollY();
  const [currentPage, setCurrentPage] = useState('home');
  const [products, setProducts] = useState(() =>
    loadSaved('aurea_products', INITIAL_PRODUCTS)
  );
  const [orders, setOrders] = useState(() =>
    loadSaved('aurea_orders', INITIAL_ORDERS)
  );
  const [currentUser, setCurrentUser] = useState(() =>
    loadSaved('aurea_user', null)
  );
  const [pendingCheckout, setPendingCheckout] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTone, setSelectedTone] = useState('All Tones');
  const [sortBy, setSortBy] = useState('trending');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const [cart, setCart] = useState(() =>
    loadSaved('aurea_cart', [
      { key: 'aurea-01-M', product: INITIAL_PRODUCTS[0], size: 'M', qty: 1 },
    ])
  );
  const [wishlist, setWishlist] = useState(() =>
    loadSaved('aurea_wishlist', ['aurea-02'])
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoFeedback, setPromoFeedback] = useState('');
  const [checkoutSuccess, setCheckoutSuccess] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('aurea_products', JSON.stringify(products));
      localStorage.setItem('aurea_orders', JSON.stringify(orders));
      localStorage.setItem('aurea_user', JSON.stringify(currentUser));
      localStorage.setItem('aurea_cart', JSON.stringify(cart));
      localStorage.setItem('aurea_wishlist', JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [products, orders, currentUser, cart, wishlist]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message) => setToast({ id: Date.now(), message });

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.qty, 0),
    [cart]
  );

  const discountAmount = appliedPromo ? Math.round(subtotal * 0.15) : 0;
  const shippingCost = subtotal >= 250 || subtotal === 0 ? 0 : 18;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingCost);
  const freeShippingRemaining = Math.max(0, 250 - subtotal);

  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateShop = (category, tone) => {
    setSelectedCategory(category);
    setSelectedTone(tone);
    navigateTo('shop');
  };

  const addToCart = (product, size = 'M', qty = 1) => {
    const chosenSize = product.sizes.includes(size) ? size : product.sizes[0];
    const key = `${product.id}-${chosenSize}`;
    setCheckoutSuccess(null);
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { key, product, size: chosenSize, qty }];
    });
    showToast(`Added ${product.name} (${chosenSize}) to bag`);
  };

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const toggleWishlist = (productId) => {
    const prod = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(`Removed ${prod ? prod.name : 'item'} from saved`);
        return prev.filter((id) => id !== productId);
      }
      showToast(`Saved ${prod ? prod.name : 'item'} to wishlist`);
      return [...prev, productId];
    });
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'AUREA15') {
      setAppliedPromo('AUREA15');
      setPromoFeedback('15% Atelier discount applied!');
    } else {
      setAppliedPromo(null);
      setPromoFeedback('Try code AUREA15 for 15% off.');
    }
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;

    if (!currentUser) {
      setPendingCheckout(true);
      setCartOpen(false);
      navigateTo('auth');
      showToast('Please sign in to place your order');
      return;
    }

    const newOrder = {
      id: `AUR-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: currentUser.name,
      customerEmail: currentUser.email,
      date: 'Dec 03, 2026',
      itemsCount: cartCount,
      itemsSummary: cart
        .map((c) => `${c.product.name} (${c.size} x${c.qty})`)
        .join(', '),
      total: finalTotal,
      status: 'Processing',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCheckoutSuccess(newOrder);
    setCart([]);
    setAppliedPromo(null);
    setPromoCode('');
    setPromoFeedback('');
    showToast(`Order ${newOrder.id} confirmed!`);
  };

 const handleAuthenticate = (user) => {
  setCurrentUser(user);
  showToast(`Signed in as ${user.name}`);
  if (user.role === 'admin') {
    setPendingCheckout(false);
    navigateTo('admin');
  } else if (pendingCheckout) {
    setPendingCheckout(false);
    navigateTo('shop');
    setCartOpen(true);
  } else {
    navigateTo('home');
  }
};

  const handleLogout = () => {
    setCurrentUser(null);
    showToast('Signed out successfully');
    if (currentPage === 'admin') navigateTo('home');
  };

  // Admin CRUD Handlers
  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Published "${newProduct.name}" to storefront`);
  };

  const handleEditProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
    showToast(`Updated "${updatedProduct.name}"`);
  };

  const handleDuplicateProduct = (product) => {
    const copy = {
      ...product,
      id: `aurea-${Date.now()}`,
      name: `${product.name} (Copy)`,
    };
    setProducts((prev) => [copy, ...prev]);
    showToast(`Duplicated "${product.name}"`);
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product removed from inventory');
  };

  const handleAdjustStock = (id, delta) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p
      )
    );
  };

  const handleUpdateOrderStatus = (orderId, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`Order ${orderId} marked ${status}`);
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
    setNewsletterEmail('');
    showToast('Welcome to AUREA Private Access');
  };

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div
      className="min-h-screen relative overflow-x-hidden text-[#F6EFE6] selection:bg-[#C86428] selection:text-white"
      style={{
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        background:
          'radial-gradient(circle at 12% 10%, #4A2E20 0%, #241712 45%, #170F0C 100%)',
      }}
    >
      {/* Parallax Ambient Light Orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-35 blur-3xl will-change-transform"
          style={{
            transform: `translate3d(0, ${scrollY * 0.1}px, 0)`,
            background:
              'radial-gradient(circle, #C86428 0%, rgba(200,100,40,0) 70%)',
          }}
        />
        <div
          className="absolute top-1/3 -right-28 w-[28rem] h-[28rem] rounded-full opacity-25 blur-3xl will-change-transform"
          style={{
            transform: `translate3d(0, ${-scrollY * 0.08}px, 0)`,
            background:
              'radial-gradient(circle, #E8D5B7 0%, rgba(232,213,183,0) 70%)',
          }}
        />
        <div
          className="absolute bottom-16 left-1/4 w-96 h-96 rounded-full opacity-25 blur-3xl will-change-transform"
          style={{
            transform: `translate3d(0, ${scrollY * 0.05}px, 0)`,
            background:
              'radial-gradient(circle, #B5521E 0%, rgba(181,82,30,0) 70%)',
          }}
        />
      </div>

      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        currentUser={currentUser}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onLogout={handleLogout}
        showSearch={showSearch}
        setShowSearch={setShowSearch}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 pb-28 md:pb-20">
        {currentPage === 'home' && (
          <HomePage
            products={products}
            scrollY={scrollY}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            onQuickView={setQuickViewProduct}
            onAddToCart={addToCart}
            onNavigateShop={handleNavigateShop}
            newsletterEmail={newsletterEmail}
            setNewsletterEmail={setNewsletterEmail}
            newsletterDone={newsletterDone}
            onNewsletterSubmit={handleNewsletter}
          />
        )}

        {currentPage === 'shop' && (
          <ShopPage
            products={products}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedTone={selectedTone}
            setSelectedTone={setSelectedTone}
            sortBy={sortBy}
            setSortBy={setSortBy}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            onQuickView={setQuickViewProduct}
            onAddToCart={addToCart}
          />
        )}

        {currentPage === 'auth' && (
          <AuthPage
            pendingCheckout={pendingCheckout}
            onAuthenticate={handleAuthenticate}
            onCancel={() => {
              setPendingCheckout(false);
              navigateTo('shop');
            }}
          />
        )}

       {currentPage === 'admin' && currentUser?.role === 'admin' &&  (
          <AdminPage
            products={products}
            orders={orders}
            onAddProduct={handleAddProduct}
            onEditProduct={handleEditProduct}
            onDuplicateProduct={handleDuplicateProduct}
            onDeleteProduct={handleDeleteProduct}
            onAdjustStock={handleAdjustStock}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onBackToStore={() => navigateTo('shop')}
          />
        )}
      </main>

      <footer className="relative z-10 border-t border-[#E8D5B7]/12 bg-[#170F0C]/75 backdrop-blur-xl pb-24 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C8B6A2]">
          <div className="flex items-center gap-2">
            <span className="font-semibold tracking-[0.24em] text-[#F3E5CE]">
              Being Besharam
            </span>
          
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <GlassButton
              variant="mocha"
              size="xs"
              onClick={() => navigateTo('home')}
            >
              Home
            </GlassButton>
            <GlassButton
              variant="mocha"
              size="xs"
              onClick={() => navigateTo('shop')}
            >
              Shop
            </GlassButton>
            <GlassButton
              variant="mocha"
              size="xs"
              onClick={() => navigateTo('auth')}
            >
              Account
            </GlassButton>
            
          </div>
        </div>
      </footer>

      <MobileTabBar
        currentPage={currentPage}
        onNavigate={navigateTo}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      {quickViewProduct && (
        <ProductModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={addToCart}
        />
      )}

      {cartOpen && (
        <CartDrawer
          cart={cart}
          cartCount={cartCount}
          subtotal={subtotal}
          discountAmount={discountAmount}
          shippingCost={shippingCost}
          finalTotal={finalTotal}
          freeShippingRemaining={freeShippingRemaining}
          currentUser={currentUser}
          promoCode={promoCode}
          setPromoCode={setPromoCode}
          appliedPromo={appliedPromo}
          promoFeedback={promoFeedback}
          checkoutSuccess={checkoutSuccess}
          onClearCheckoutSuccess={() => setCheckoutSuccess(null)}
          onApplyPromo={handleApplyPromo}
          onUpdateQty={updateCartQty}
          onRemove={removeFromCart}
          onPlaceOrder={handlePlaceOrder}
          onClose={() => setCartOpen(false)}
        />
      )}

      {wishlistOpen && (
        <WishlistDrawer
          products={wishlistedProducts}
          onMoveToBag={(product) => {
            addToCart(product, 'M', 1);
            setWishlistOpen(false);
            setCartOpen(true);
          }}
          onRemove={toggleWishlist}
          onClose={() => setWishlistOpen(false)}
        />
      )}

      {toast && (
        <div className="fixed bottom-20 md:bottom-5 right-4 z-50 rounded-2xl bg-[#2B1D16]/92 backdrop-blur-xl border border-[#E8D5B7]/30 px-4 py-3 shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm text-[#FAF3E8]">
          <span className="w-2 h-2 rounded-full bg-[#D46A2E]" />
          {toast.message}
        </div>
      )}
    </div>
  );
}