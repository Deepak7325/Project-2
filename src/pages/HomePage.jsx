import React from 'react';
import { Sparkles, ArrowRight, Truck, Tag, RefreshCw, ShieldCheck, Check } from 'lucide-react';
import GlassButton from '../components/GlassButton';
import ProductCard from '../components/ProductCard';
import RevealOnScroll from '../components/RevealOnScroll';
import { HERO_IMAGE } from '../data/products';

export default function HomePage({
  products,
  scrollY,
  wishlist,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  onNavigateShop,
  newsletterEmail,
  setNewsletterEmail,
  newsletterDone,
  onNewsletterSubmit,
}) {
  const featuredProducts = products.slice(0, 8);
  const heroBgOffset = Math.min(scrollY * 0.24, 130);
  const heroCardOffset = Math.max(-scrollY * 0.05, -24);
  const midParallaxOffset = Math.max(-45, Math.min(45, (scrollY - 900) * 0.08));

  return (
    <div className="space-y-14 sm:space-y-20">
      {/* Parallax Hero Section */}
      <section className="pt-5 sm:pt-7">
        <div className="relative rounded-3xl overflow-hidden border border-[#E8D5B7]/25 shadow-[0_24px_60px_rgba(0,0,0,0.55)] min-h-[450px] sm:min-h-[540px] flex items-end sm:items-center">
          <img
            src={HERO_IMAGE}
            alt="AUREA Autumn Winter Mocha and Champagne Collection"
            style={{
              transform: `translate3d(0, ${heroBgOffset}px, 0) scale(1.14)`,
            }}
            className="absolute inset-0 w-full h-full object-cover object-center will-change-transform transition-transform duration-75 ease-out"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(24,15,11,0.9) 0%, rgba(36,23,18,0.58) 52%, rgba(24,15,11,0.28) 100%)',
            }}
          />

          <div
            style={{ transform: `translate3d(0, ${heroCardOffset}px, 0)` }}
            className="relative z-10 w-full p-4 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6 will-change-transform"
          >
            <div className="max-w-xl rounded-3xl bg-[#261913]/58 backdrop-blur-2xl border border-[#E8D5B7]/25 p-5 sm:p-8 shadow-[0_14px_42px_rgba(0,0,0,0.45)]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C86428]/25 border border-[#C86428]/50 text-[#F3D5B5] text-[11px] font-medium tracking-wider uppercase mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#E8D5B7]" />
                Autumn / Winter 2026 • {products.length} Pieces
              </div>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#FAF3E8] leading-[1.08]">
                Warmth, Draped in{' '}
                <span className="bg-gradient-to-r from-[#F3E5CE] via-[#E5C185] to-[#D46A2E] bg-clip-text text-transparent">
                  Glass &amp; Gold
                </span>
              </h1>
              <p className="mt-3.5 text-sm sm:text-base text-[#DECAB4] leading-relaxed">
                Architectural tailoring meets fluid silk in our signature
                palette of mocha brown, champagne gold, and burnt amber.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <GlassButton
                  variant="amber"
                  size="lg"
                  onClick={() => onNavigateShop('All', 'All Tones')}
                >
                  Shop All {products.length} Pieces
                  <ArrowRight className="w-4 h-4" />
                </GlassButton>
                <GlassButton
                  variant="champagne"
                  size="lg"
                  onClick={() => onNavigateShop('All', 'Burnt Amber')}
                >
                  Explore Burnt Amber
                </GlassButton>
              </div>
            </div>

            <div className="hidden sm:grid grid-cols-2 lg:grid-cols-1 gap-3 lg:w-64">
              <div className="rounded-2xl bg-[#261913]/58 backdrop-blur-xl border border-[#E8D5B7]/22 px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#C86428]/25 border border-[#C86428]/40 flex items-center justify-center text-[#E8D5B7]">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#FAF3E8]">
                    Complimentary Express
                  </p>
                  <p className="text-[11px] text-[#C8B6A2]">Orders over $250</p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#261913]/58 backdrop-blur-xl border border-[#E8D5B7]/22 px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E8D5B7]/15 border border-[#E8D5B7]/30 flex items-center justify-center text-[#E8D5B7]">
                  <Tag className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#FAF3E8]">
                    Code: AUREA15
                  </p>
                  <p className="text-[11px] text-[#C8B6A2]">
                    15% off your first bag
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending 4-Column Average-Size Product Grid */}
      <RevealOnScroll>
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D46A2E]">
                Editor&apos;s Picks
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#FAF3E8] mt-1">
                Trending Now
              </h2>
            </div>
            <GlassButton
              variant="champagne"
              size="sm"
              onClick={() => onNavigateShop('All', 'All Tones')}
            >
              Browse All {products.length} Products
              <ArrowRight className="w-4 h-4" />
            </GlassButton>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {featuredProducts.map((product) => (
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
        </section>
      </RevealOnScroll>

      {/* Mid-Page Parallax Lookbook Band */}
      <RevealOnScroll>
        <section className="relative rounded-3xl overflow-hidden border border-[#E8D5B7]/22 min-h-[260px] sm:min-h-[300px] flex items-center shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
          <img
            src={HERO_IMAGE}
            alt="AUREA Atelier Craftsmanship"
            style={{
              transform: `translate3d(0, ${midParallaxOffset}px, 0) scale(1.22)`,
            }}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-50 will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A110D]/92 via-[#2B1B14]/75 to-[#3D2215]/70" />
          <div className="relative z-10 p-6 sm:p-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E5C185]">
              Architectural Tailoring
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#FAF3E8] mt-2">
              Crafted for Effortless Layering
            </h2>
            <p className="text-sm text-[#DECAB4] mt-2.5 leading-relaxed">
              From Italian virgin wool overcoats to 22-momme mulberry silk, every
              piece in our 20-item capsule pairs seamlessly across mocha,
              champagne, and burnt amber.
            </p>
            <div className="mt-5">
              <GlassButton
                variant="amber"
                size="md"
                onClick={() => onNavigateShop('Outerwear', 'All Tones')}
              >
                Explore Outerwear
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* Signature Palette Story */}
      <RevealOnScroll>
        <section className="rounded-3xl bg-[#2B1D16]/55 backdrop-blur-2xl border border-[#E8D5B7]/20 p-5 sm:p-10 shadow-[0_16px_48px_rgba(0,0,0,0.4)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D46A2E]">
                The Signature Triad
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#FAF3E8] mt-1">
                Shop by Color Mood
              </h2>
            </div>
            <p className="text-sm text-[#C8B6A2] max-w-md">
              Every silhouette is dyed to harmonize across our three signature
              tones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {[
              {
                tone: 'Mocha Brown',
                hex: '#4E3427',
                accent: 'from-[#4E3427]/80 to-[#241712]/90',
                desc: 'Grounded espresso wool, blazers, and Italian leather.',
              },
              {
                tone: 'Champagne Gold',
                hex: '#E5CEAA',
                accent: 'from-[#C9AE82]/35 to-[#2D2018]/90',
                desc: 'Luminous mulberry silk and gilded gabardine draping.',
              },
              {
                tone: 'Burnt Amber',
                hex: '#C86428',
                accent: 'from-[#C86428]/55 to-[#2A1913]/90',
                desc: 'Sun-baked cashmere knits, suede jackets & linen sets.',
              },
            ].map((card) => (
              <div
                key={card.tone}
                className={`rounded-2xl bg-gradient-to-br ${card.accent} backdrop-blur-xl border border-[#E8D5B7]/20 p-5 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="w-10 h-10 rounded-xl border border-[#E8D5B7]/40 shadow-inner"
                      style={{ backgroundColor: card.hex }}
                    />
                    <span className="text-[11px] font-mono text-[#E8D5B7]/75">
                      {card.hex}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#FAF3E8]">
                    {card.tone}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#DECAB4]/85 mt-1.5 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-5">
                  <GlassButton
                    variant="champagne"
                    size="sm"
                    className="w-full"
                    onClick={() => onNavigateShop('All', card.tone)}
                  >
                    Shop {card.tone}
                  </GlassButton>
                </div>
              </div>
            ))}
          </div>
        </section>
      </RevealOnScroll>

      {/* Perks + VIP Newsletter */}
      <RevealOnScroll>
        <section className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: Truck,
                title: 'Express Worldwide',
                text: 'Carbon-neutral delivery free on orders $250+.',
              },
              {
                icon: RefreshCw,
                title: '30-Day Atelier Returns',
                text: 'Complimentary size exchanges & prepaid labels.',
              },
              {
                icon: ShieldCheck,
                title: 'Craftsmanship Guarantee',
                text: 'Traceable Italian wool, mulberry silk & cashmere.',
              },
            ].map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.title}
                  className="rounded-2xl bg-[#2B1D16]/48 backdrop-blur-xl border border-[#E8D5B7]/16 p-5 flex items-start gap-3.5"
                >
                  <div className="p-2.5 rounded-xl bg-[#C86428]/20 border border-[#C86428]/35 text-[#E8D5B7]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#FAF3E8]">
                      {perk.title}
                    </h3>
                    <p className="text-xs text-[#C8B6A2] mt-1">{perk.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-3xl bg-gradient-to-r from-[#3D261C]/78 via-[#2B1D16]/78 to-[#4A2818]/78 backdrop-blur-2xl border border-[#E8D5B7]/25 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-lg">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E5C185]">
                Private Access
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#FAF3E8] mt-1">
                Join the AUREA Drop List
              </h2>
              <p className="text-sm text-[#DECAB4] mt-2">
                Unlock early capsule releases and code{' '}
                <span className="font-mono text-[#F3E5CE] bg-[#1A110D]/55 px-1.5 py-0.5 rounded">
                  AUREA15
                </span>{' '}
                for 15% off.
              </p>
            </div>

            {newsletterDone ? (
              <div className="flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-[#C86428]/25 border border-[#E8D5B7]/30 text-sm text-[#FAF3E8]">
                <Check className="w-5 h-5 text-[#E5C185]" />
                You&apos;re on the list! Use AUREA15 in your bag.
              </div>
            ) : (
              <form
                onSubmit={onNewsletterSubmit}
                className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="sm:w-72 px-4 py-3 rounded-2xl bg-[#1A110D]/72 border border-[#E8D5B7]/25 text-sm text-[#FAF3E8] placeholder-[#C8B6A2]/60 focus:outline-none focus:border-[#C86428]"
                />
                <GlassButton type="submit" variant="amber" size="lg">
                  Unlock Access
                </GlassButton>
              </form>
            )}
          </div>
        </section>
      </RevealOnScroll>
    </div>
  );
}
