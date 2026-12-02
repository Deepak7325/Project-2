import React from 'react';
import { ShoppingBag, X, CheckCircle2, Trash2, Minus, Plus, Lock } from 'lucide-react';
import GlassButton from './GlassButton';

export default function CartDrawer({
  cart,
  cartCount,
  subtotal,
  discountAmount,
  shippingCost,
  finalTotal,
  freeShippingRemaining,
  currentUser,
  promoCode,
  setPromoCode,
  appliedPromo,
  promoFeedback,
  checkoutSuccess,
  onClearCheckoutSuccess,
  onApplyPromo,
  onUpdateQty,
  onRemove,
  onPlaceOrder,
  onClose,
}) {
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
            <ShoppingBag className="w-5 h-5 text-[#E5C185]" />
            <h2 className="text-lg font-semibold text-[#FAF3E8]">
              Your Bag ({cartCount})
            </h2>
          </div>
          <GlassButton
            variant="mocha"
            size="iconSm"
            ariaLabel="Close bag"
            onClick={onClose}
          >
            <X className="w-4 h-4" />
          </GlassButton>
        </div>

        {cart.length > 0 && (
          <div className="px-5 py-3 bg-[#2E2019]/70 border-b border-[#E8D5B7]/12">
            <p className="text-xs text-[#DECAB4]">
              {freeShippingRemaining === 0
                ? 'You unlocked complimentary express shipping!'
                : `Add $${freeShippingRemaining} more for free express shipping`}
            </p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#170F0C] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#C86428] to-[#E5C185] transition-all duration-300"
                style={{ width: `${Math.min(100, (subtotal / 250) * 100)}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {checkoutSuccess ? (
            <div className="rounded-2xl bg-[#2E2019]/75 border border-[#E8D5B7]/25 p-6 text-center my-6">
              <div className="w-12 h-12 rounded-full bg-[#C86428]/25 border border-[#E8D5B7]/40 text-[#E5C185] flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-[#FAF3E8]">
                Order Confirmed
              </h3>
              <p className="text-xs text-[#C8B6A2] mt-1">
                Order{' '}
                <span className="font-mono text-[#F3E5CE]">
                  {checkoutSuccess.id}
                </span>{' '}
                for {checkoutSuccess.customerName}
              </p>
              <p className="text-sm text-[#DECAB4] mt-3">
                {checkoutSuccess.itemsCount}{' '}
                {checkoutSuccess.itemsCount === 1 ? 'piece' : 'pieces'} • Paid{' '}
                <span className="font-semibold text-[#F3E5CE]">
                  ${checkoutSuccess.total}
                </span>
              </p>
              <div className="mt-5">
                <GlassButton
                  variant="amber"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    onClearCheckoutSuccess();
                    onClose();
                  }}
                >
                  Continue Shopping
                </GlassButton>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-10 h-10 text-[#C8B6A2]/40 mx-auto mb-3" />
              <p className="text-sm font-medium text-[#FAF3E8]">
                Your shopping bag is empty
              </p>
              <p className="text-xs text-[#C8B6A2] mt-1">
                Explore mocha, champagne, and burnt amber pieces.
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.key}
                className="flex gap-3.5 p-3 rounded-2xl bg-[#2E2019]/60 border border-[#E8D5B7]/15"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-24 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-medium text-[#FAF3E8] leading-snug">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-[#C8B6A2] mt-0.5">
                        Size {item.size} • {item.product.tone}
                      </p>
                    </div>
                    <GlassButton
                      variant="danger"
                      size="iconSm"
                      ariaLabel={`Remove ${item.product.name}`}
                      onClick={() => onRemove(item.key)}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </GlassButton>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1">
                      <GlassButton
                        variant="mocha"
                        size="iconSm"
                        ariaLabel="Decrease quantity"
                        onClick={() => onUpdateQty(item.key, -1)}
                      >
                        <Minus className="w-3 h-3" />
                      </GlassButton>
                      <span className="w-6 text-center text-xs font-medium text-[#FAF3E8]">
                        {item.qty}
                      </span>
                      <GlassButton
                        variant="mocha"
                        size="iconSm"
                        ariaLabel="Increase quantity"
                        onClick={() => onUpdateQty(item.key, 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </GlassButton>
                    </div>
                    <span className="text-sm font-semibold text-[#F3E5CE]">
                      ${item.product.price * item.qty}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-[#E8D5B7]/15 bg-[#1D130F]/85 space-y-3.5">
            <form onSubmit={onApplyPromo} className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Promo code (AUREA15)"
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#2B1D16]/75 border border-[#E8D5B7]/20 text-xs text-[#FAF3E8] placeholder-[#C8B6A2]/60 focus:outline-none focus:border-[#C86428]"
              />
              <GlassButton type="submit" variant="champagne" size="sm">
                Apply
              </GlassButton>
            </form>
            {promoFeedback && (
              <p className="text-xs text-[#E5C185]">{promoFeedback}</p>
            )}

            <div className="space-y-1.5 text-xs text-[#C8B6A2]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#FAF3E8]">${subtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#E5C185]">
                  <span>Discount ({appliedPromo})</span>
                  <span>-${discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Express Shipping</span>
                <span className="text-[#FAF3E8]">
                  {shippingCost === 0 ? 'Free' : `$${shippingCost}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#FAF3E8] pt-2 border-t border-[#E8D5B7]/15">
                <span>Total</span>
                <span>${finalTotal}</span>
              </div>
            </div>

            {!currentUser && (
              <p className="text-[11px] text-[#E5C185] flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                Sign in is required to place your order.
              </p>
            )}

            <GlassButton
              variant="amber"
              size="lg"
              className="w-full"
              onClick={onPlaceOrder}
            >
              {currentUser
                ? `Place Order • $${finalTotal}`
                : `Sign In to Order • $${finalTotal}`}
            </GlassButton>
          </div>
        )}
      </aside>
    </div>
  );
}
