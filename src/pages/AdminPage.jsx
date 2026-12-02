import React, { useState, useMemo } from 'react';
import { DollarSign, ClipboardList, Package, TrendingUp, PlusCircle, Minus, Plus, Trash2, Search, Pencil, Copy, X } from 'lucide-react';
import GlassButton from '../components/GlassButton';
import { CATEGORIES, STUDIO_IMAGES, STUDIO_IMAGE_OPTIONS, TONE_HEX_MAP } from '../data/products';

export default function AdminPage({
  products,
  orders,
  onAddProduct,
  onEditProduct,
  onDuplicateProduct,
  onDeleteProduct,
  onAdjustStock,
  onUpdateOrderStatus,
  onBackToStore,
}) {
  const [adminTab, setAdminTab] = useState('products');
  const [inventoryQuery, setInventoryQuery] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);

  // Add Product Form State
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Outerwear');
  const [newTone, setNewTone] = useState('Mocha Brown');
  const [newPrice, setNewPrice] = useState('');
  const [newOriginalPrice, setNewOriginalPrice] = useState('');
  const [newStock, setNewStock] = useState('12');
  const [newBadge, setNewBadge] = useState('New Drop');
  const [newImage, setNewImage] = useState(STUDIO_IMAGES.mochaCoat);
  const [newDesc, setNewDesc] = useState('');

  const totalRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + o.total, 0),
    [orders]
  );

  const totalStock = useMemo(
    () => products.reduce((sum, p) => sum + p.stock, 0),
    [products]
  );

  const filteredInventory = useMemo(() => {
    const q = inventoryQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tone.toLowerCase().includes(q)
    );
  }, [products, inventoryQuery]);

  const handleCreateProduct = (e) => {
    e.preventDefault();
    const numericPrice = Number(newPrice);
    const numericOrig = newOriginalPrice ? Number(newOriginalPrice) : null;
    const numericStock = Math.max(0, Number(newStock) || 10);
    if (!newName.trim() || !numericPrice || numericPrice <= 0) return;

    onAddProduct({
      id: `aurea-${Date.now()}`,
      name: newName.trim(),
      category: newCategory,
      tone: newTone,
      toneHex: TONE_HEX_MAP[newTone] || '#4E3427',
      price: numericPrice,
      originalPrice: numericOrig && numericOrig > numericPrice ? numericOrig : null,
      stock: numericStock,
      rating: 5.0,
      reviews: 1,
      badge: newBadge,
      sizes: newCategory === 'Accessories' ? ['One Size'] : ['XS', 'S', 'M', 'L', 'XL'],
      image: newImage,
      description:
        newDesc.trim() ||
        `Atelier-crafted ${newTone.toLowerCase()} piece tailored for modern layering.`,
      details: ['Atelier Limited Release', 'Signature palette dye', 'Express shipping eligible'],
    });

    setNewName('');
    setNewPrice('');
    setNewOriginalPrice('');
    setNewStock('12');
    setNewDesc('');
    setAdminTab('products');
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name.trim()) return;
    const price = Number(editingProduct.price);
    const orig = editingProduct.originalPrice
      ? Number(editingProduct.originalPrice)
      : null;
    if (!price || price <= 0) return;

    onEditProduct({
      ...editingProduct,
      name: editingProduct.name.trim(),
      price,
      originalPrice: orig && orig > price ? orig : null,
      stock: Math.max(0, Number(editingProduct.stock) || 0),
      toneHex: TONE_HEX_MAP[editingProduct.tone] || '#4E3427',
    });
    setEditingProduct(null);
  };

  return (
    <section className="pt-6 sm:pt-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D46A2E]">
            Store Management
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#FAF3E8] mt-1">
            AUREA Admin Portal
          </h1>
        </div>
        <GlassButton variant="champagne" size="sm" onClick={onBackToStore}>
          View Live Storefront
        </GlassButton>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {[
          {
            label: 'Total Revenue',
            value: `$${totalRevenue.toLocaleString()}`,
            icon: DollarSign,
          },
          {
            label: 'Total Orders',
            value: orders.length,
            icon: ClipboardList,
          },
          {
            label: 'Active Products',
            value: products.length,
            icon: Package,
          },
          {
            label: 'Units in Stock',
            value: totalStock,
            icon: TrendingUp,
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl bg-[#2B1D16]/60 backdrop-blur-2xl border border-[#E8D5B7]/20 p-4 sm:p-5 shadow-lg"
            >
              <div className="flex items-center justify-between text-[#D8BC8E] mb-2">
                <span className="text-xs font-medium">{kpi.label}</span>
                <Icon className="w-4 h-4 text-[#E5C185]" />
              </div>
              <p className="text-xl sm:text-2xl font-semibold text-[#FAF3E8]">
                {kpi.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Admin Tabs */}
      <div className="flex flex-wrap gap-2.5">
        <GlassButton
          variant="mocha"
          size="sm"
          active={adminTab === 'products'}
          onClick={() => setAdminTab('products')}
        >
          <Package className="w-4 h-4" />
          Inventory ({products.length})
        </GlassButton>
        <GlassButton
          variant="mocha"
          size="sm"
          active={adminTab === 'add'}
          onClick={() => setAdminTab('add')}
        >
          <PlusCircle className="w-4 h-4" />
          Add Product
        </GlassButton>
        <GlassButton
          variant="mocha"
          size="sm"
          active={adminTab === 'orders'}
          onClick={() => setAdminTab('orders')}
        >
          <ClipboardList className="w-4 h-4" />
          Orders ({orders.length})
        </GlassButton>
      </div>

      {/* Tab 1: Inventory Management with Edit / Duplicate / Stock / Delete */}
      {adminTab === 'products' && (
        <div className="rounded-3xl bg-[#2B1D16]/58 backdrop-blur-2xl border border-[#E8D5B7]/20 p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-[#FAF3E8]">
              Manage Products ({filteredInventory.length})
            </h2>
            <div className="relative sm:w-72">
              <Search className="w-4 h-4 text-[#D8BC8E]/70 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={inventoryQuery}
                onChange={(e) => setInventoryQuery(e.target.value)}
                placeholder="Filter inventory..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#1A110D]/75 border border-[#E8D5B7]/20 text-xs sm:text-sm text-[#FAF3E8] placeholder-[#C8B6A2]/60 focus:outline-none focus:border-[#C86428]"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredInventory.map((product) => (
              <div
                key={product.id}
                className="rounded-2xl bg-[#1D130F]/65 border border-[#E8D5B7]/16 p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-14 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-[#FAF3E8]">
                        {product.name}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-[#C86428]/20 border border-[#E8D5B7]/20 text-[10px] text-[#F3E5CE]">
                        {product.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#C8B6A2] mt-0.5">
                      {product.category} • {product.tone} •{' '}
                      <span className="text-[#F3E5CE] font-semibold">
                        ${product.price}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2">
                  <div className="flex items-center gap-1.5 mr-1">
                    <GlassButton
                      variant="mocha"
                      size="iconSm"
                      ariaLabel="Decrease stock"
                      onClick={() => onAdjustStock(product.id, -1)}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </GlassButton>
                    <span className="min-w-[58px] text-center text-xs font-medium text-[#FAF3E8]">
                      {product.stock} qty
                    </span>
                    <GlassButton
                      variant="mocha"
                      size="iconSm"
                      ariaLabel="Increase stock"
                      onClick={() => onAdjustStock(product.id, 1)}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </GlassButton>
                  </div>

                  <GlassButton
                    variant="champagne"
                    size="xs"
                    onClick={() => setEditingProduct({ ...product })}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </GlassButton>
                  <GlassButton
                    variant="mocha"
                    size="iconSm"
                    ariaLabel={`Duplicate ${product.name}`}
                    onClick={() => onDuplicateProduct(product)}
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </GlassButton>
                  <GlassButton
                    variant="danger"
                    size="iconSm"
                    ariaLabel={`Delete ${product.name}`}
                    onClick={() => onDeleteProduct(product.id)}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </GlassButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Add New Product */}
      {adminTab === 'add' && (
        <form
          onSubmit={handleCreateProduct}
          className="rounded-3xl bg-[#2B1D16]/58 backdrop-blur-2xl border border-[#E8D5B7]/20 p-5 sm:p-7 space-y-5 max-w-3xl"
        >
          <h2 className="text-lg font-semibold text-[#FAF3E8]">
            Add New Clothing Item
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs text-[#D8BC8E] mb-1.5">
                Product Name
              </label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Espresso Cashmere Wrap Coat"
                className="w-full px-4 py-2.5 rounded-2xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8] focus:outline-none focus:border-[#C86428]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#D8BC8E] mb-1.5">
                Category
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#1A110D]/85 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
              >
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c} className="bg-[#241712]">
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-[#D8BC8E] mb-1.5">
                Color Tone
              </label>
              <select
                value={newTone}
                onChange={(e) => setNewTone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#1A110D]/85 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
              >
                <option value="Mocha Brown" className="bg-[#241712]">
                  Mocha Brown
                </option>
                <option value="Champagne Gold" className="bg-[#241712]">
                  Champagne Gold
                </option>
                <option value="Burnt Amber" className="bg-[#241712]">
                  Burnt Amber
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-[#D8BC8E] mb-1.5">
                Price (USD)
              </label>
              <input
                type="number"
                required
                min="10"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="295"
                className="w-full px-4 py-2.5 rounded-2xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#D8BC8E] mb-1.5">
                Compare-at Price (Optional)
              </label>
              <input
                type="number"
                min="0"
                value={newOriginalPrice}
                onChange={(e) => setNewOriginalPrice(e.target.value)}
                placeholder="350"
                className="w-full px-4 py-2.5 rounded-2xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#D8BC8E] mb-1.5">
                Initial Stock
              </label>
              <input
                type="number"
                min="0"
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#D8BC8E] mb-1.5">
                Badge Label
              </label>
              <select
                value={newBadge}
                onChange={(e) => setNewBadge(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#1A110D]/85 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
              >
                {['New Drop', 'Trending', 'Bestseller', 'Limited'].map((b) => (
                  <option key={b} value={b} className="bg-[#241712]">
                    {b}
                  </option>
                ))}
              </select>
            </div>

            {/* Studio Photo Picker */}
            <div className="sm:col-span-2">
              <span className="block text-xs text-[#D8BC8E] mb-2">
                Select Studio Photography
              </span>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {STUDIO_IMAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setNewImage(opt.src)}
                    title={opt.label}
                    className={`aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all ${
                      newImage === opt.src
                        ? 'border-[#C86428] scale-105 shadow-lg'
                        : 'border-[#E8D5B7]/15 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={opt.src}
                      alt={opt.label}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs text-[#D8BC8E] mb-1.5">
                Description
              </label>
              <textarea
                rows="3"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Describe fabric, silhouette, and fit..."
                className="w-full px-4 py-2.5 rounded-2xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
              />
            </div>
          </div>

          <GlassButton type="submit" variant="amber" size="lg">
            <PlusCircle className="w-4 h-4" />
            Publish to Storefront
          </GlassButton>
        </form>
      )}

      {/* Tab 3: Customer Orders */}
      {adminTab === 'orders' && (
        <div className="rounded-3xl bg-[#2B1D16]/58 backdrop-blur-2xl border border-[#E8D5B7]/20 p-4 sm:p-6 space-y-4">
          <h2 className="text-lg font-semibold text-[#FAF3E8]">
            Customer Orders
          </h2>
          {orders.length === 0 ? (
            <p className="text-sm text-[#C8B6A2] py-6 text-center">
              No orders placed yet.
            </p>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl bg-[#1D130F]/65 border border-[#E8D5B7]/16 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#E5C185]">
                        {order.id}
                      </span>
                      <span className="text-xs text-[#C8B6A2]">
                        • {order.date}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#C86428]/25 border border-[#E8D5B7]/25 text-[#FAF3E8]">
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#FAF3E8]">
                      {order.customerName}{' '}
                      <span className="text-xs text-[#C8B6A2] font-normal">
                        ({order.customerEmail})
                      </span>
                    </p>
                    <p className="text-xs text-[#DECAB4]/85">
                      {order.itemsSummary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-[#E8D5B7]/12">
                    <span className="text-base font-semibold text-[#F3E5CE]">
                      ${order.total}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {['Processing', 'Shipped', 'Delivered'].map((status) => (
                        <GlassButton
                          key={status}
                          variant="mocha"
                          size="xs"
                          active={order.status === status}
                          onClick={() => onUpdateOrderStatus(order.id, status)}
                        >
                          {status}
                        </GlassButton>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Glass Edit Product Modal */}
      {editingProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md"
          onClick={() => setEditingProduct(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#2A1C16]/92 backdrop-blur-2xl border border-[#E8D5B7]/28 p-5 sm:p-7 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#FAF3E8]">
                Edit Product
              </h3>
              <GlassButton
                variant="mocha"
                size="iconSm"
                ariaLabel="Close edit modal"
                onClick={() => setEditingProduct(null)}
              >
                <X className="w-4 h-4" />
              </GlassButton>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="sm:col-span-2">
                <label className="block text-xs text-[#D8BC8E] mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={editingProduct.name}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, name: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#D8BC8E] mb-1">
                  Category
                </label>
                <select
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      category: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A110D]/85 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c} className="bg-[#241712]">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#D8BC8E] mb-1">
                  Color Tone
                </label>
                <select
                  value={editingProduct.tone}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, tone: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A110D]/85 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
                >
                  <option value="Mocha Brown" className="bg-[#241712]">
                    Mocha Brown
                  </option>
                  <option value="Champagne Gold" className="bg-[#241712]">
                    Champagne Gold
                  </option>
                  <option value="Burnt Amber" className="bg-[#241712]">
                    Burnt Amber
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#D8BC8E] mb-1">
                  Price (USD)
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={editingProduct.price}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      price: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#D8BC8E] mb-1">
                  Stock Units
                </label>
                <input
                  type="number"
                  min="0"
                  value={editingProduct.stock}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      stock: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#D8BC8E] mb-1">Badge</label>
                <select
                  value={editingProduct.badge}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      badge: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A110D]/85 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
                >
                  {['Trending', 'New Drop', 'Bestseller', 'Limited'].map((b) => (
                    <option key={b} value={b} className="bg-[#241712]">
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#D8BC8E] mb-1">
                  Compare-at Price
                </label>
                <input
                  type="number"
                  min="0"
                  value={editingProduct.originalPrice || ''}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      originalPrice: e.target.value,
                    })
                  }
                  placeholder="Optional"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs text-[#D8BC8E] mb-1">
                  Description
                </label>
                <textarea
                  rows="3"
                  value={editingProduct.description}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      description: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8]"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <GlassButton
                variant="mocha"
                size="sm"
                onClick={() => setEditingProduct(null)}
              >
                Cancel
              </GlassButton>
              <GlassButton type="submit" variant="amber" size="md">
                Save Changes
              </GlassButton>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
