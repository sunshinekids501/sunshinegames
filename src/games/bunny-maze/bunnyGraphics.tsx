import React from 'react';

export const BunnyCharacterSvg: React.FC<{ className?: string; happy?: boolean }> = ({
  className = 'w-full h-full',
  happy = false
}) => (
  <svg viewBox="0 0 100 100" className={className} aria-label="Cute Bunny">
    {/* Soft drop shadow */}
    <ellipse cx="50" cy="89" rx="26" ry="7" fill="#000000" opacity="0.12" />
    {/* Long Bunny Ears */}
    <ellipse cx="38" cy="28" rx="9" ry="22" transform="rotate(-10 38 28)" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2.5" />
    <ellipse cx="38" cy="29" rx="4.5" ry="14" transform="rotate(-10 38 29)" fill="#F9A8D4" />
    <ellipse cx="62" cy="28" rx="9" ry="22" transform="rotate(10 62 28)" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2.5" />
    <ellipse cx="62" cy="29" rx="4.5" ry="14" transform="rotate(10 62 29)" fill="#F9A8D4" />
    {/* Fluffy Head */}
    <ellipse cx="50" cy="60" rx="28" ry="25" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
    {/* Eyes */}
    {happy ? (
      <>
        <path d="M35 56 Q39 50 43 56" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M57 56 Q61 50 65 56" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
      </>
    ) : (
      <>
        <circle cx="39" cy="55" r="4" fill="#1E293B" />
        <circle cx="40.3" cy="53.5" r="1.4" fill="#FFFFFF" />
        <circle cx="61" cy="55" r="4" fill="#1E293B" />
        <circle cx="62.3" cy="53.5" r="1.4" fill="#FFFFFF" />
      </>
    )}
    {/* Rosy Cheeks */}
    <circle cx="30" cy="63" r="5" fill="#FB7185" opacity="0.5" />
    <circle cx="70" cy="63" r="5" fill="#FB7185" opacity="0.5" />
    {/* Cute Pink Nose & Mouth */}
    <ellipse cx="50" cy="62" rx="4.5" ry="3.2" fill="#F43F5E" />
    <path d="M44 68 Q47 72 50 67 Q53 72 56 68" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    {/* Whiskers */}
    <line x1="18" y1="60" x2="28" y2="62" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="18" y1="67" x2="28" y2="66" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="82" y1="60" x2="72" y2="62" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="82" y1="67" x2="72" y2="66" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const CarrotGoalSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-full'
}) => (
  <svg viewBox="0 0 100 100" className={className} aria-label="Juicy Carrot">
    {/* Soft glow */}
    <circle cx="50" cy="54" r="36" fill="#FEF08A" opacity="0.55" />
    {/* Leafy Green Tops */}
    <path d="M50 32 Q40 12 34 20 Q42 28 48 34" fill="#22C55E" stroke="#15803D" strokeWidth="2" strokeLinejoin="round" />
    <path d="M50 32 Q50 10 58 14 Q54 25 50 34" fill="#16A34A" stroke="#15803D" strokeWidth="2" strokeLinejoin="round" />
    <path d="M52 33 Q65 16 68 24 Q60 30 53 35" fill="#4ADE80" stroke="#15803D" strokeWidth="2" strokeLinejoin="round" />
    {/* Orange Carrot Body */}
    <path
      d="M34 36 Q50 28 66 36 L54 84 Q50 92 46 84 Z"
      fill="#F97316"
      stroke="#C2410C"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Carrot Ridges */}
    <path d="M40 48 L51 48" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M48 60 L58 60" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M45 71 L53 71" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
    {/* Highlight */}
    <path d="M41 40 L45 64" stroke="#FDBA74" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
  </svg>
);
