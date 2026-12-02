import React, { useState } from 'react';
import { Lock, AlertCircle } from 'lucide-react';
import GlassButton from '../components/GlassButton';

const ADMIN_EMAIL = 'admin@aurea.com';
const ADMIN_PASSWORD = 'admin123'; 

export default function AuthPage({ pendingCheckout, onAuthenticate, onCancel }) {
  const [mode, setMode] = useState('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

 const handleSubmit = (e) => {
  e.preventDefault();
  const cleanEmail = email.trim().toLowerCase();

  if (!cleanEmail || !password.trim()) {
    setError('Please enter your email and password.');
    return;
  }

  // Check Admin credentials first (works in both Sign In and Create Account)
  if (cleanEmail === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    setError('');
    onAuthenticate({
      name: 'Atelier Admin',
      email: ADMIN_EMAIL,
      role: 'admin',
    });
    return;
  }

  if (mode === 'signup' && !name.trim()) {
    setError('Please enter your full name.');
    return;
  }

  setError('');
  onAuthenticate({
    name: mode === 'signup' ? name.trim() : cleanEmail.split('@')[0],
    email: cleanEmail,
    role: 'customer',
  });
};

  const handleQuickDemo = (role) => {
    if (role === 'admin') {
      onAuthenticate({
        name: 'Atelier Admin',
        email: 'admin@aurea.com',
        role: 'admin',
      });
    } else {
      onAuthenticate({
        name: 'Riya Sharma',
        email: 'riya@example.com',
        role: 'customer',
      });
    }
  };

  return (
    <section className="pt-8 sm:pt-12 max-w-md mx-auto">
      <div className="rounded-3xl bg-[#2A1C16]/72 backdrop-blur-2xl border border-[#E8D5B7]/25 p-6 sm:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.55)]">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F3E5CE] via-[#C86428] to-[#5E3A28] flex items-center justify-center mx-auto mb-3 border border-[#F3E5CE]/40 shadow-lg">
            <Lock className="w-5 h-5 text-[#1C120E]" />
          </div>
          <h1 className="text-2xl font-semibold text-[#FAF3E8]">
            {mode === 'signin' ? 'Sign In to AUREA' : 'Create Your Account'}
          </h1>
          <p className="text-xs sm:text-sm text-[#C8B6A2] mt-1">
            {pendingCheckout
              ? 'Please sign in to place your order and track delivery.'
              : 'Access your saved wardrobe, orders, and VIP drops.'}
          </p>
        </div>

        {pendingCheckout && (
          <div className="mb-5 rounded-2xl bg-[#C86428]/20 border border-[#E8D5B7]/30 px-4 py-3 flex items-center gap-2.5 text-xs text-[#F7EFE2]">
            <AlertCircle className="w-4 h-4 text-[#E5C185] shrink-0" />
            <span>Sign in required to complete your shopping bag order.</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 mb-6">
          <GlassButton
            variant="mocha"
            size="sm"
            active={mode === 'signin'}
            onClick={() => {
              setMode('signin');
              setError('');
            }}
          >
            Sign In
          </GlassButton>
          <GlassButton
            variant="mocha"
            size="sm"
            active={mode === 'signup'}
            onClick={() => {
              setMode('signup');
              setError('');
            }}
          >
            Create Account
          </GlassButton>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-medium text-[#D8BC8E] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-2xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8] placeholder-[#C8B6A2]/50 focus:outline-none focus:border-[#C86428]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#D8BC8E] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-2xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8] placeholder-[#C8B6A2]/50 focus:outline-none focus:border-[#C86428]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#D8BC8E] mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-2xl bg-[#1A110D]/75 border border-[#E8D5B7]/22 text-sm text-[#FAF3E8] placeholder-[#C8B6A2]/50 focus:outline-none focus:border-[#C86428]"
            />
          </div>

          {error && <p className="text-xs text-[#F5A882]">{error}</p>}

          <GlassButton type="submit" variant="amber" size="lg" className="w-full">
            {mode === 'signin'
              ? pendingCheckout
                ? 'Sign In & Continue to Order'
                : 'Sign In'
              : 'Create Account & Continue'}
          </GlassButton>
        </form>

        <div className="mt-6 pt-5 border-t border-[#E8D5B7]/15">
          <p className="text-[11px] uppercase tracking-wider text-center text-[#C8B6A2] mb-3">
            Quick Demo Sign In
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <GlassButton
              variant="champagne"
              size="sm"
              onClick={() => handleQuickDemo('customer')}
            >
              Customer Demo
            </GlassButton>
            <GlassButton
              variant="mocha"
              size="sm"
              onClick={() => handleQuickDemo('admin')}
            >
              Admin Demo
            </GlassButton>
          </div>
          <div className="mt-4 text-center">
            <GlassButton variant="mocha" size="xs" onClick={onCancel}>
              Back to Store
            </GlassButton>
          </div>
        </div>
      </div>
    </section>
  );
}
