import React, { useMemo } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import GlassButton from '../components/GlassButton';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, TONES } from '../data/products';

export default function ShopPage({
  products,
  selectedCategory,
  setSelectedCategory,
  selectedTone,
  setSelectedTone,
  sortBy,
  setSortBy,
  searchQuery,
  setSearchQuery,
  wishlist,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}) {
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchCat =
        selectedCategory === 'All' || p.category === selectedCategory;
      const matchTone =
        selectedTone === 'All Tones' || p.tone === selectedTone;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tone.toLowerCase().includes(q);
      return matchCat && matchTone && matchQuery;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, selectedCategory, selectedTone, sortBy, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedTone('All Tones');
    setSearchQuery('');
    setSortBy('trending');
  };

  return (
    <section className="pt-6 sm:pt-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D46A2E]">
            Full Collection • Showing {filteredProducts.length} of{' '}
            {products.length}
          </p>
          <h1 className="text-2xl sm:text-4xl font-semibold text-[#FAF3E8] mt-1">
            Shop AUREA
          </h1>
        </div>

        <div className="flex items-center gap-2.5 self-start md:self-auto">
          <SlidersHorizontal className="w-4 h-4 text-[#D8BC8E]" />
          <label htmlFor="shop-sort" className="sr-only">
            Sort products
          </label>
          <select
            id="shop-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-2xl bg-[#2B1D16]/78 backdrop-blur-xl border border-[#E8D5B7]/25 px-3.5 py-2.5 text-xs sm:text-sm text-[#FAF3E8] focus:outline-none focus:border-[#C86428]"
          >
            <option value="trending" className="bg-[#241712]">
              Sort: Trending
            </option>
            <option value="price-asc" className="bg-[#241712]">
              Price: Low to High
            </option>
            <option value="price-desc" className="bg-[#241712]">
              Price: High to Low
            </option>
            <option value="rating" className="bg-[#241712]">
              Top Rated
            </option>
          </select>
        </div>
      </div>

      <div className="rounded-3xl bg-[#2B1D16]/55 backdrop-blur-2xl border border-[#E8D5B7]/18 p-4 mb-8 space-y-3 lg:space-y-0 lg:flex lg:items-center lg:justify-between gap-4 shadow-[0_8px_28px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          {CATEGORIES.map((cat) => (
            <GlassButton
              key={cat}
              variant="mocha"
              size="sm"
              active={selectedCategory === cat}
              className="shrink-0"
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </GlassButton>
          ))}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 lg:border-l lg:border-[#E8D5B7]/15 lg:pl-4">
          {TONES.map((tone) => (
            <GlassButton
              key={tone.label}
              variant={selectedTone === tone.label ? 'champagne' : 'mocha'}
              size="xs"
              className="shrink-0"
              onClick={() => setSelectedTone(tone.label)}
            >
              {tone.swatch && (
                <span
                  className="w-3 h-3 rounded-full border border-white/40"
                  style={{ backgroundColor: tone.swatch }}
                />
              )}
              {tone.label}
            </GlassButton>
          ))}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl bg-[#2B1D16]/52 backdrop-blur-xl border border-[#E8D5B7]/18 p-10 sm:p-14 text-center">
          <p className="text-lg font-medium text-[#FAF3E8]">
            No pieces match your current filter.
          </p>
          <p className="text-sm text-[#C8B6A2] mt-1">
            Try clearing your search or switching color tones.
          </p>
          <div className="mt-5">
            <GlassButton variant="amber" size="md" onClick={resetFilters}>
              Reset All Filters
            </GlassButton>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isSaved={wishlist.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}
