import React from 'react';
import { Heart, X, Trash2 } from 'lucide-react';
import GlassButton from './GlassButton';

export default function WishlistDrawer({ products, onMoveToBag, onRemove, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/62 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#241712]/92 backdrop-blur-2xl border-l border-[#E8D5B7]/22 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-[#E8D5B7]/15 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-[#D46A2E]" />
            <h2 className="text-lg font-semibold text-[#FAF3E8]">
              Saved Pieces ({products.length})
            </h2>
          </div>
          <GlassButton
            variant="mocha"
            size="iconSm"
            ariaLabel="Close wishlist"
            onClick={onClose}
          >
            <X className="w-4 h-4" />
          </GlassButton>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {products.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="w-10 h-10 text-[#C8B6A2]/40 mx-auto mb-3" />
              <p className="text-sm font-medium text-[#FAF3E8]">
                No saved pieces yet
              </p>
              <p className="text-xs text-[#C8B6A2] mt-1">
                Tap the heart on any item to save it here.
              </p>
            </div>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="flex gap-3.5 p-3 rounded-2xl bg-[#2E2019]/60 border border-[#E8D5B7]/15"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-24 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-[#FAF3E8]">
                      {product.name}
                    </h4>
                    <p className="text-xs text-[#C8B6A2] mt-0.5">
                      ${product.price} • {product.tone}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <GlassButton
                      variant="amber"
                      size="xs"
                      className="flex-1"
                      onClick={() => onMoveToBag(product)}
                    >
                      Move to Bag
                    </GlassButton>
                    <GlassButton
                      variant="danger"
                      size="iconSm"
                      ariaLabel="Remove saved item"
                      onClick={() => onRemove(product.id)}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </GlassButton>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
