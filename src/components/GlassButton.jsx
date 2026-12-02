import React from 'react';

export default function GlassButton({
  children,
  variant = 'mocha',
  size = 'md',
  active = false,
  className = '',
  type = 'button',
  onClick,
  disabled = false,
  ariaLabel,
}) {
  const sizeStyles = {
    xs: 'px-2.5 py-1.5 text-[11px] sm:text-xs rounded-xl min-h-[32px]',
    sm: 'px-3.5 py-2 text-xs sm:text-sm rounded-xl min-h-[38px]',
    md: 'px-5 py-2.5 text-sm rounded-2xl min-h-[44px]',
    lg: 'px-6 py-3.5 text-sm sm:text-base rounded-2xl min-h-[48px]',
    icon: 'w-10 h-10 p-0 rounded-2xl',
    iconSm: 'w-8 h-8 p-0 rounded-xl',
  };

  const variantClasses = {
    amber:
      'text-white font-medium border border-[#F5DEC0]/42 bg-gradient-to-b from-[#DF7C3D]/95 via-[#C86428]/90 to-[#8E3F14]/95 hover:from-[#EB8B4C] hover:via-[#D56E30] hover:to-[#9F4818]',
    champagne:
      'text-[#FAF3E8] font-medium border border-[#F3E5CE]/45 bg-gradient-to-b from-[#E8D5B7]/32 via-[#D8BC8E]/18 to-[#7D5E3E]/25 hover:from-[#F3E5CE]/42 hover:via-[#E5C89B]/26 hover:to-[#8E6D49]/35',
    mocha: active
      ? 'text-white font-medium border border-[#F5DEC0]/45 bg-gradient-to-b from-[#D97436]/90 via-[#BA5620]/85 to-[#7D3612]/90'
      : 'text-[#F3E5CE] font-medium border border-[#E8D5B7]/25 bg-gradient-to-b from-[#4C3629]/65 via-[#2E1F18]/65 to-[#1C120D]/80 hover:from-[#5D4334]/75 hover:via-[#3A271E]/75 hover:to-[#241711]/85',
    danger:
      'text-[#FFD8C4] font-medium border border-[#E07A3C]/35 bg-gradient-to-b from-[#7A2D18]/70 via-[#541C0E]/75 to-[#331008]/85 hover:from-[#96381F]/80 hover:to-[#45160B]/90',
  };

  const shadowStyle =
    variant === 'amber' || active
      ? {
          boxShadow:
            'inset 0 1.5px 1px rgba(255,244,228,0.52), inset 0 -2px 5px rgba(45,15,4,0.5), 0 10px 24px -6px rgba(200,100,40,0.45), 0 2px 6px rgba(0,0,0,0.35)',
        }
      : {
          boxShadow:
            'inset 0 1.5px 1px rgba(255,246,232,0.34), inset 0 -2px 5px rgba(10,5,3,0.45), 0 8px 20px -6px rgba(0,0,0,0.45)',
        };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      style={shadowStyle}
      className={`group relative overflow-hidden inline-flex items-center justify-center gap-1.5 backdrop-blur-xl transition-all duration-200 ease-out select-none hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0.5 active:scale-[0.97] disabled:opacity-45 disabled:pointer-events-none ${sizeStyles[size]} ${variantClasses[variant]} ${className}`}
    >
      <span className="pointer-events-none absolute inset-x-1 top-0.5 h-[44%] rounded-t-xl bg-gradient-to-b from-white/25 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
      <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
        {children}
      </span>
    </button>
  );
}
