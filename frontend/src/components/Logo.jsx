import React from 'react'

// Unique SVG logo - "FAST FOOD DELIVERY" - never seen before
export default function Logo({ size = 'md' }) {
  const s = size === 'sm' ? 32 : size === 'lg' ? 56 : 42

  return (
    <div className="flex items-center gap-2 select-none">
      {/* SVG Icon */}
      <svg width={s} height={s} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6B00"/>
            <stop offset="100%" stopColor="#FF0066"/>
          </linearGradient>
          <linearGradient id="g2" x1="0" y1="0" x2="56" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFD700"/>
            <stop offset="100%" stopColor="#FF6B00"/>
          </linearGradient>
        </defs>
        {/* Plate base */}
        <ellipse cx="28" cy="42" rx="22" ry="6" fill="url(#g1)" opacity="0.3"/>
        {/* Burger bun top */}
        <path d="M8 28 Q8 14 28 14 Q48 14 48 28 Z" fill="url(#g1)"/>
        {/* Sesame seeds */}
        <ellipse cx="20" cy="20" rx="2" ry="1" fill="white" opacity="0.6"/>
        <ellipse cx="28" cy="17" rx="2" ry="1" fill="white" opacity="0.6"/>
        <ellipse cx="36" cy="20" rx="2" ry="1" fill="white" opacity="0.6"/>
        {/* Lettuce */}
        <path d="M6 30 Q10 26 14 30 Q18 26 22 30 Q26 26 30 30 Q34 26 38 30 Q42 26 46 30 Q48 32 46 33 Q42 29 38 33 Q34 29 30 33 Q26 29 22 33 Q18 29 14 33 Q10 29 6 33 Z" fill="#4CAF50"/>
        {/* Patty */}
        <rect x="8" y="33" width="40" height="6" rx="3" fill="#8B4513"/>
        {/* Cheese */}
        <path d="M7 39 L49 39 L51 43 L5 43 Z" fill="url(#g2)"/>
        {/* Bun bottom */}
        <path d="M6 43 Q6 50 28 50 Q50 50 50 43 Z" fill="url(#g1)"/>
        {/* Lightning bolt - speed */}
        <path d="M30 4 L22 18 H28 L20 32 L36 16 H30 Z" fill="#FFD700" stroke="white" strokeWidth="0.5"/>
      </svg>

      {/* Text */}
      <div className="leading-none">
        <div className="flex items-baseline gap-0.5">
          <span style={{
            fontSize: size === 'sm' ? 16 : size === 'lg' ? 26 : 20,
            fontWeight: 900,
            background: 'linear-gradient(135deg, #FF6B00, #FF0066)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.5px',
            lineHeight: 1
          }}>FAST</span>
        </div>
        <div style={{
          fontSize: size === 'sm' ? 7 : size === 'lg' ? 10 : 8,
          fontWeight: 700,
          color: '#666',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          marginTop: 1
        }}>FOOD DELIVERY</div>
      </div>
    </div>
  )
}
