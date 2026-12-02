import React, { useState } from 'react';
import { X, Star, Check, Minus, Plus } from 'lucide-react';
import GlassButton from './GlassButton';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [size, setSize] = useState(
    product.sizes.includes('M') ? 'M' : product.sizes[0]
  );
  const [qty, setQty] = useState(1);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/68 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#2A1C16]/88 backdrop-blur-2xl border border-[#E8D5B7]/25 shadow-[0_24px_70px_rgba(0,0,0,0.65)] grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-3.5 right-3.5 z-10">
          <GlassButton
            variant="mocha"
            size="iconSm"
            ariaLabel="Close quick view"
            onClick={onClose}
          >
            <X className="w-4 h-4" />
          </GlassButton>
        </div>

        <div className="aspect-[3/4] md:aspect-auto bg-[#1A110D]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-5 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#D8BC8E] mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#C86428]/25 border border-[#C86428]/45 text-[#F3E5CE]">
                {product.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-[#E5C185] text-[#E5C185]" />
                {product.rating} ({product.reviews})
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold text-[#FAF3E8]">
              {product.name}
            </h3>

            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="text-2xl font-semibold text-[#F3E5CE]">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#C8B6A2]/60 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <p className="mt-3 text-sm text-[#DECAB4] leading-relaxed">
              {product.description}
            </p>

            <ul className="mt-4 space-y-1.5 text-xs text-[#C8B6A2]">
              {product.details.map((d) => (
                <li key={d} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#D46A2E] shrink-0" />
                  {d}
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <span className="block text-xs font-medium uppercase tracking-wider text-[#D8BC8E] mb-2">
                Select Size
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <GlassButton
                    key={sz}
                    variant="mocha"
                    size="xs"
                    active={size === sz}
                    className="min-w-[44px]"
                    onClick={() => setSize(sz)}
                  >
                    {sz}
                  </GlassButton>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E8D5B7]/15 flex items-center gap-3">
            <div className="flex items-center gap-1">
              <GlassButton
                variant="mocha"
                size="iconSm"
                ariaLabel="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                <Minus className="w-3.5 h-3.5" />
              </GlassButton>
              <span className="w-8 text-center text-sm font-medium text-[#FAF3E8]">
                {qty}
              </span>
              <GlassButton
                variant="mocha"
                size="iconSm"
                ariaLabel="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
              >
                <Plus className="w-3.5 h-3.5" />
              </GlassButton>
            </div>

            <GlassButton
              variant="amber"
              size="md"
              className="flex-1"
              onClick={() => {
                onAddToCart(product, size, qty);
                onClose();
              }}
            >
              Add to Bag • ${product.price * qty}
            </GlassButton>
          </div>
        </div>
      </div>
    </div>
  );
}
