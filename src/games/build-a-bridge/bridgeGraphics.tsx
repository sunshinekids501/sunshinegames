import React from 'react';
import { DestinationType, PieceType } from './bridgeEngine';

interface GraphicProps {
  className?: string;
}

/* ---------------- Bridge Piece Illustrations ---------------- */

export const BridgePieceSvg: React.FC<{
  type: PieceType;
  className?: string;
}> = ({ type, className = 'w-full h-full' }) => {
  switch (type) {
    case 'stone':
      return (
        <svg viewBox="0 0 80 64" className={className} aria-hidden="true">
          {/* Soft shadow under stone */}
          <ellipse cx="40" cy="48" rx="33" ry="12" fill="#0C4A6E" opacity="0.22" />
          {/* Rounded mossy river stepping stone */}
          <path
            d="M11 36c0-15 12-23 29-23s29 8 29 23c0 12-12 18-29 18S11 48 11 36Z"
            fill="#94A3B8"
            stroke="#475569"
            strokeWidth="3"
          />
          {/* Sunlit stone top surface */}
          <ellipse cx="40" cy="30" rx="22" ry="12" fill="#CBD5E1" />
          <ellipse cx="32" cy="26" rx="8" ry="4" fill="#F1F5F9" opacity="0.85" />
          {/* Cute moss tuft */}
          <circle cx="56" cy="25" r="4.5" fill="#4ADE80" stroke="#15803D" strokeWidth="1.8" />
          <circle cx="60" cy="28" r="3" fill="#22C55E" />
        </svg>
      );

    case 'plank':
      return (
        <svg viewBox="0 0 80 64" className={className} aria-hidden="true">
          {/* Side shadow thickness */}
          <rect x="4" y="25" width="72" height="24" rx="7" fill="#92400E" stroke="#78350F" strokeWidth="2.8" />
          {/* Sunny cedar deck plank */}
          <rect x="4" y="17" width="72" height="24" rx="7" fill="#F59E0B" stroke="#78350F" strokeWidth="2.8" />
          {/* Wood grain lines */}
          <path d="M16 25h22M46 28h18M18 33h32" stroke="#D97706" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
          {/* Brass bolts on corners */}
          <circle cx="13" cy="24" r="2.8" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.5" />
          <circle cx="67" cy="24" r="2.8" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.5" />
          <circle cx="13" cy="34" r="2.8" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.5" />
          <circle cx="67" cy="34" r="2.8" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.5" />
        </svg>
      );

    case 'log':
      return (
        <svg viewBox="0 0 160 64" className={className} aria-hidden="true">
          {/* Shadow */}
          <rect x="6" y="34" width="148" height="20" rx="10" fill="#0C4A6E" opacity="0.22" />
          {/* Main sturdy horizontal log */}
          <rect x="6" y="16" width="148" height="32" rx="14" fill="#92400E" stroke="#451A03" strokeWidth="3" />
          {/* Warm top bark highlight */}
          <rect x="14" y="20" width="132" height="9" rx="4.5" fill="#B45309" opacity="0.8" />
          {/* Bark texture notches */}
          <path d="M36 28h18M70 38h24M110 27h20M48 41h12" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
          {/* Right cut end grain circle */}
          <ellipse cx="141" cy="32" rx="9" ry="13" fill="#FDE68A" stroke="#451A03" strokeWidth="2.5" />
          <ellipse cx="141" cy="32" rx="4.5" ry="6.5" fill="none" stroke="#B45309" strokeWidth="1.8" />
          {/* Cute tiny sprout leaf on log */}
          <path d="M58 17c-2-6 4-10 8-6 1 5-3 7-8 6Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
        </svg>
      );

    case 'arch':
      return (
        <svg viewBox="0 0 160 64" className={className} aria-hidden="true">
          {/* Decorative wooden handrail posts behind */}
          <path
            d="M14 40 C48 4, 112 4, 146 40"
            fill="none"
            stroke="#FB7185"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M36 23v14M62 14v18M80 12v19M98 14v18M124 23v14" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
          {/* Main curved arch bridge deck */}
          <path
            d="M4 44 C42 12, 118 12, 156 44 L156 56 C118 28, 42 28, 4 56 Z"
            fill="#FBBF24"
            stroke="#92400E"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Colorful stripe accent along arch */}
          <path
            d="M10 47 C45 19, 115 19, 150 47"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {/* Soft deck underside shadow */}
          <path
            d="M14 55 C46 31, 114 31, 146 55"
            fill="none"
            stroke="#78350F"
            strokeWidth="2.4"
            opacity="0.45"
          />
        </svg>
      );
  }
};

/** Fixed river boulder pillar sitting in the water between bridge gaps */
export const RiverPillarSvg: React.FC<GraphicProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 80 64" className={className} aria-hidden="true">
    <ellipse cx="40" cy="52" rx="33" ry="9" fill="#FFFFFF" opacity="0.45" />
    <path
      d="M8 44c0-17 11-29 32-29s32 12 32 29c0 8-12 12-32 12S8 52 8 44Z"
      fill="#78716C"
      stroke="#44403C"
      strokeWidth="3"
    />
    <ellipse cx="40" cy="27" rx="22" ry="10" fill="#A8A29E" />
    <ellipse cx="32" cy="24" rx="8" ry="3.5" fill="#D6D3D1" opacity="0.8" />
    {/* Cute tiny green grass tuft */}
    <path d="M52 24c0-5 2-8 5-9-1 4-1 7 0 9M56 24c2-4 5-6 7-6-2 3-3 5-3 6" fill="none" stroke="#4ADE80" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

/** Dashed subtle silhouette placed in empty river gap slots so shape matching is crystal clear */
export const WaterGapSilhouette: React.FC<{
  expectedType: PieceType;
  highlighted?: boolean;
  isHint?: boolean;
}> = ({ expectedType, highlighted = false, isHint = false }) => {
  const stroke = isHint
    ? '#F59E0B'
    : highlighted
    ? '#10B981'
    : 'rgba(255,255,255,0.88)';
  const fill = isHint
    ? 'rgba(254,243,199,0.55)'
    : highlighted
    ? 'rgba(209,250,229,0.6)'
    : 'rgba(255,255,255,0.18)';

  if (expectedType === 'stone') {
    return (
      <svg viewBox="0 0 80 64" className="w-full h-full pointer-events-none" aria-hidden="true">
        <path
          d="M11 36c0-15 12-23 29-23s29 8 29 23c0 12-12 18-29 18S11 48 11 36Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="3"
          strokeDasharray="7 5"
        />
      </svg>
    );
  }

  if (expectedType === 'plank') {
    return (
      <svg viewBox="0 0 80 64" className="w-full h-full pointer-events-none" aria-hidden="true">
        <rect
          x="5"
          y="19"
          width="70"
          height="26"
          rx="7"
          fill={fill}
          stroke={stroke}
          strokeWidth="3"
          strokeDasharray="7 5"
        />
      </svg>
    );
  }

  if (expectedType === 'log') {
    return (
      <svg viewBox="0 0 160 64" className="w-full h-full pointer-events-none" aria-hidden="true">
        <rect
          x="6"
          y="17"
          width="148"
          height="30"
          rx="14"
          fill={fill}
          stroke={stroke}
          strokeWidth="3"
          strokeDasharray="9 6"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 160 64" className="w-full h-full pointer-events-none" aria-hidden="true">
      <path
        d="M5 44 C42 12, 118 12, 155 44 L155 55 C118 28, 42 28, 5 55 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="3"
        strokeDasharray="9 6"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/* ---------------- 8 Whimsical Destination Illustrations ---------------- */

export const DestinationSvg: React.FC<{
  type: DestinationType;
  className?: string;
}> = ({ type, className = 'w-14 h-14' }) => {
  switch (type) {
    case 'carrot-patch':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <ellipse cx="36" cy="56" rx="26" ry="9" fill="#92400E" opacity="0.35" />
          <path d="M24 38l-3 18h12l-3-18Z" fill="#FB923C" stroke="#C2410C" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M26 38c-3-9 2-15 6-10M28 38c3-9 9-12 10-7" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M44 33l-4 23h14l-4-23Z" fill="#F97316" stroke="#C2410C" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M46 33c-3-10 2-17 7-11M49 33c4-10 10-13 11-7" fill="none" stroke="#16A34A" strokeWidth="3.8" strokeLinecap="round" />
        </svg>
      );

    case 'lotus-lily':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <ellipse cx="36" cy="50" rx="27" ry="12" fill="#22C55E" stroke="#15803D" strokeWidth="2.4" />
          <path d="M36 50L57 44" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
          <path d="M36 22c-6 8-6 18 0 22 6-4 6-14 0-22Z" fill="#F472B6" stroke="#DB2777" strokeWidth="2" />
          <path d="M24 27c-3 9 2 18 11 18-1-8-4-15-11-18Z" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2" />
          <path d="M48 27c3 9-2 18-11 18 1-8 4-15 11-18Z" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2" />
          <circle cx="36" cy="40" r="4.5" fill="#FDE047" />
        </svg>
      );

    case 'berry-bush':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <circle cx="24" cy="44" r="15" fill="#22C55E" stroke="#15803D" strokeWidth="2.4" />
          <circle cx="48" cy="44" r="15" fill="#22C55E" stroke="#15803D" strokeWidth="2.4" />
          <circle cx="36" cy="31" r="17" fill="#4ADE80" stroke="#15803D" strokeWidth="2.4" />
          <circle cx="25" cy="42" r="4.5" fill="#F43F5E" />
          <circle cx="40" cy="29" r="4.5" fill="#F43F5E" />
          <circle cx="49" cy="46" r="4.5" fill="#F43F5E" />
          <circle cx="33" cy="49" r="4" fill="#FB7185" />
        </svg>
      );

    case 'mushroom-home':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <rect x="23" y="37" width="26" height="23" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.4" />
          <path d="M31 60V48c0-5 10-5 10 0v12Z" fill="#92400E" />
          <circle cx="38" cy="54" r="1.4" fill="#FDE047" />
          <path d="M10 39c0-17 12-26 26-26s26 9 26 26c0 4-4 5-26 5s-26-1-26-5Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <circle cx="25" cy="27" r="4.5" fill="#FFFFFF" />
          <circle cx="45" cy="24" r="5" fill="#FFFFFF" />
          <circle cx="36" cy="35" r="3.2" fill="#FFFFFF" />
        </svg>
      );

    case 'acorn-tree':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <rect x="30" y="39" width="12" height="22" rx="4" fill="#92400E" stroke="#451A03" strokeWidth="2.2" />
          <circle cx="25" cy="31" r="13" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />
          <circle cx="47" cy="31" r="13" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />
          <circle cx="36" cy="21" r="15" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" />
          <circle cx="28" cy="28" r="3.5" fill="#D97706" />
          <circle cx="45" cy="32" r="3.5" fill="#D97706" />
        </svg>
      );

    case 'picnic-basket':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <path d="M22 36c0-18 28-18 28 0" fill="none" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="14" y="35" width="44" height="24" rx="6" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" />
          <path d="M14 43h44M14 51h44M25 35v24M36 35v24M47 35v24" stroke="#B45309" strokeWidth="2" />
          <rect x="12" y="32" width="48" height="7" rx="3.5" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
        </svg>
      );

    case 'cozy-cottage':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <rect x="17" y="34" width="38" height="26" rx="5" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.4" />
          <path d="M11 37L36 14l25 23Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="30" y="42" width="12" height="18" rx="4" fill="#92400E" />
          <rect x="21" y="40" width="6" height="6" rx="1.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.5" />
          <rect x="45" y="40" width="6" height="6" rx="1.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.5" />
        </svg>
      );

    case 'starry-nest':
      return (
        <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
          <path
            d="M36 10l4 9 10 1-7.5 6.5 2.5 9.5L36 31l-9 5 2.5-9.5L22 20l10-1Z"
            fill="#FDE047"
            stroke="#CA8A04"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M13 42c2 14 44 14 46 0Z" fill="#B45309" stroke="#78350F" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M19 46c8 4 26 4 34 0M22 51c7 3 21 3 28 0" fill="none" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
  }
};
