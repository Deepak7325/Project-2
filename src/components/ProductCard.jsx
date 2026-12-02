import React from 'react';
import { Heart, Star } from 'lucide-react';
import GlassButton from './GlassButton';

export default function ProductCard({ product, isSaved, onToggleWishlist, onQuickView, onAddToCart }) {
  return (
    <article className="group rounded-2xl bg-[#2E2019]/54 backdrop-blur-2xl border border-[#E8D5B7]/18 hover:border-[#E8D5B7]/42 overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.36)] hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Compact Balanced 4:5 Studio Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#1D130F]">
        <img
          src={product.image}
          alt={product.name}
          onClick={() => onQuickView(product)}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 cursor-pointer"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A110D]/80 via-transparent to-transparent" />

        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
          <span className="px-2.5 py-0.5 rounded-full bg-[#241712]/72 backdrop-blur-md border border-[#E8D5B7]/25 text-[10px] font-medium text-[#F3E5CE]">
            {product.badge}
          </span>
          <GlassButton
            variant={isSaved ? 'amber' : 'mocha'}
            size="iconSm"
            ariaLabel={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
            onClick={() => onToggleWishlist(product.id)}
          >
            <Heart className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
          </GlassButton>
        </div>

        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center gap-1.5">
          <GlassButton
            variant="mocha"
            size="xs"
            className="flex-1"
            onClick={() => onQuickView(product)}
          >
            View
          </GlassButton>
          <GlassButton
            variant="amber"
            size="xs"
            className="flex-1"
            onClick={() => onAddToCart(product, 'M', 1)}
          >
            + Bag
          </GlassButton>
        </div>
      </div>

      {/* Balanced Compact Product Info */}
      <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] text-[#C8B6A2] mb-1">
            <span className="inline-flex items-center gap-1.5 truncate">
              <span
                className="w-2 h-2 rounded-full border border-white/30 shrink-0"
                style={{ backgroundColor: product.toneHex }}
              />
              <span className="truncate">{product.tone}</span>
            </span>
            <span className="inline-flex items-center gap-0.5 text-[#E8D5B7] shrink-0">
              <Star className="w-3 h-3 fill-[#E5C185] text-[#E5C185]" />
              {product.rating}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-left text-xs sm:text-sm font-semibold text-[#FAF3E8] hover:text-[#E8D5B7] transition-colors line-clamp-1"
          >
            {product.name}
          </button>
          <p className="text-[11px] text-[#C8B6A2]/80 mt-0.5 line-clamp-1">
            {product.category}
          </p>
        </div>

        <div className="mt-2.5 pt-2.5 border-t border-[#E8D5B7]/12 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm sm:text-base font-semibold text-[#F3E5CE]">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] text-[#C8B6A2]/60 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <span className="text-[10px] text-[#D8BC8E]/80">
            {product.stock} left
          </span>
        </div>
      </div>
    </article>
  );
}
