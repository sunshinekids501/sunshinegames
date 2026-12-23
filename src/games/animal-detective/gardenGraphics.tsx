import React from 'react';
import { AnimalType, GardenObjectType } from './animalDetectiveEngine';

interface GraphicProps {
  className?: string;
}

/**
 * Friendly paw-print icon used on clue tiles instead of numbers.
 * - `found`: soft mint paw with subtle check marking a nearby animal already discovered.
 * - `!found`: warm honey-brown paw representing a still-hidden nearby animal.
 */
export const PawPrintSvg: React.FC<{
  found?: boolean;
  className?: string;
}> = ({ found = false, className = 'w-8 h-8' }) => {
  const fill = found ? '#059669' : '#92400E';
  const padHighlight = found ? '#6EE7B7' : '#D97706';
  const opacity = found ? 0.58 : 1;

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Toes */}
      <ellipse cx="18" cy="24" rx="6.5" ry="8" transform="rotate(-18 18 24)" fill={fill} />
      <ellipse cx="29" cy="14" rx="6" ry="8" transform="rotate(-5 29 14)" fill={fill} />
      <ellipse cx="42" cy="15" rx="6" ry="8" transform="rotate(8 42 15)" fill={fill} />
      <ellipse cx="51" cy="26" rx="6.2" ry="7.8" transform="rotate(24 51 26)" fill={fill} />
      {/* Main pad */}
      <path
        d="M33 27c-9 0-16 8.5-15.5 16.5C18 49.5 23 53 27.5 53c2.4 0 4-.9 5.5-.9s3.1.9 5.5.9c4.5 0 9.5-3.5 10-9.5C49 35.5 42 27 33 27Z"
        fill={fill}
      />
      {/* Subtle warm pad highlight */}
      <ellipse cx="29" cy="39" rx="4.5" ry="3.2" fill={padHighlight} opacity="0.45" />
      {found && (
        <path
          d="M25 41.5l5.2 5.2L41 35.5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

/** Renders 1, 2, or 3 paw prints cleanly arranged inside a clue tile (zero digits!) */
export const PawClueCluster: React.FC<{
  total: number;
  found: number;
  className?: string;
}> = ({ total, found, className = '' }) => {
  const clampedTotal = Math.max(1, Math.min(3, total));
  const clampedFound = Math.max(0, Math.min(clampedTotal, found));
  const hiddenCount = clampedTotal - clampedFound;

  // Order paws so still-hidden paws appear first in warm brown, found paws in soft mint
  const states: boolean[] = [
    ...Array.from({ length: hiddenCount }, () => false),
    ...Array.from({ length: clampedFound }, () => true)
  ];

  if (clampedTotal === 1) {
    return (
      <div className={`flex items-center justify-center w-full h-full ${className}`}>
        <PawPrintSvg
          found={states[0]}
          className="w-[62%] h-[62%] drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]"
        />
      </div>
    );
  }

  if (clampedTotal === 2) {
    return (
      <div className={`flex items-center justify-center gap-0.5 sm:gap-1 w-full h-full ${className}`}>
        <PawPrintSvg
          found={states[0]}
          className="w-[42%] h-[42%] -rotate-12 -translate-y-1 drop-shadow-[0_1px_1px_rgba(0,0,0,0.08)]"
        />
        <PawPrintSvg
          found={states[1]}
          className="w-[42%] h-[42%] rotate-12 translate-y-1 drop-shadow-[0_1px_1px_rgba(0,0,0,0.08)]"
        />
      </div>
    );
  }

  return (
    <div className={`relative flex flex-col items-center justify-center w-full h-full ${className}`}>
      <PawPrintSvg
        found={states[0]}
        className="w-[38%] h-[38%] translate-y-0.5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.08)]"
      />
      <div className="flex items-center justify-center gap-1 sm:gap-1.5 -mt-0.5 w-full">
        <PawPrintSvg
          found={states[1]}
          className="w-[38%] h-[38%] -rotate-12 drop-shadow-[0_1px_1px_rgba(0,0,0,0.08)]"
        />
        <PawPrintSvg
          found={states[2]}
          className="w-[38%] h-[38%] rotate-12 drop-shadow-[0_1px_1px_rgba(0,0,0,0.08)]"
        />
      </div>
    </div>
  );
};

/** Subtle decorative grass blades and optional tiny blossom for unrevealed tiles */
export const GrassTileDecor: React.FC<{ variant: 0 | 1 | 2 | 3 }> = ({ variant }) => {
  return (
    <svg
      viewBox="0 0 80 80"
      className="w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Gentle soft grass blades */}
      <path
        d="M16 58c0-7-2-12-5-16 6 2 9 7 9 16M21 58c2-9 6-14 11-17-2 6-3 11-4 17"
        fill="none"
        stroke="#047857"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.22"
      />
      <path
        d="M57 29c1-5 4-9 8-11-1 4-2 8-2 11M62 29c2-4 5-6 8-7-1 3-3 5-5 7"
        fill="none"
        stroke="#A7F3D0"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Tiny corner garden detail varies per tile so the meadow feels hand-painted */}
      {variant === 0 && (
        <g transform="translate(56 54)">
          <circle cx="0" cy="-4.5" r="3.2" fill="#FEF3C7" opacity="0.88" />
          <circle cx="4.5" cy="0" r="3.2" fill="#FEF3C7" opacity="0.88" />
          <circle cx="0" cy="4.5" r="3.2" fill="#FEF3C7" opacity="0.88" />
          <circle cx="-4.5" cy="0" r="3.2" fill="#FEF3C7" opacity="0.88" />
          <circle cx="0" cy="0" r="3" fill="#FBBF24" />
        </g>
      )}
      {variant === 1 && (
        <g transform="translate(22 24)">
          <circle cx="0" cy="0" r="3" fill="#FFFFFF" opacity="0.55" />
          <circle cx="8" cy="-4" r="2.2" fill="#FEF08A" opacity="0.7" />
        </g>
      )}
      {variant === 2 && (
        <g transform="translate(58 56)">
          <circle cx="-3" cy="-2" r="3.4" fill="#FBCFE8" opacity="0.85" />
          <circle cx="3" cy="-2" r="3.4" fill="#FBCFE8" opacity="0.85" />
          <circle cx="0" cy="3" r="3.4" fill="#FBCFE8" opacity="0.85" />
          <circle cx="0" cy="-0.5" r="2.4" fill="#FDE047" />
        </g>
      )}
      {variant === 3 && (
        <path
          d="M42 54c4-4 10-4 14 0"
          fill="none"
          stroke="#A7F3D0"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.35"
        />
      )}
    </svg>
  );
};

/* ---------------- 8 Friendly Storybook Animal Illustrations ---------------- */

const BunnySvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    {/* Ears */}
    <ellipse cx="29" cy="21" rx="7.5" ry="16" transform="rotate(-10 29 21)" fill="#FFFBEB" stroke="#D6BFA9" strokeWidth="2.5" />
    <ellipse cx="29" cy="22" rx="3.8" ry="10" transform="rotate(-10 29 22)" fill="#F9A8D4" />
    <ellipse cx="51" cy="21" rx="7.5" ry="16" transform="rotate(10 51 21)" fill="#FFFBEB" stroke="#D6BFA9" strokeWidth="2.5" />
    <ellipse cx="51" cy="22" rx="3.8" ry="10" transform="rotate(10 51 22)" fill="#F9A8D4" />
    {/* Head */}
    <ellipse cx="40" cy="48" rx="22" ry="19" fill="#FFFBEB" stroke="#D6BFA9" strokeWidth="2.5" />
    {/* Cheeks */}
    <ellipse cx="25" cy="52" rx="4.5" ry="3" fill="#FBCFE8" opacity="0.85" />
    <ellipse cx="55" cy="52" rx="4.5" ry="3" fill="#FBCFE8" opacity="0.85" />
    {/* Eyes */}
    <circle cx="32" cy="45" r="3.4" fill="#3F2E21" />
    <circle cx="33.2" cy="43.8" r="1.2" fill="#FFFFFF" />
    <circle cx="48" cy="45" r="3.4" fill="#3F2E21" />
    <circle cx="49.2" cy="43.8" r="1.2" fill="#FFFFFF" />
    {/* Nose & smile */}
    <path d="M36.5 51.5c0-2 7-2 7 0 0 2-3.5 3.8-3.5 3.8s-3.5-1.8-3.5-3.8Z" fill="#F472B6" />
    <path d="M35 56.5c2 2.2 3.5 2.2 5 0 1.5 2.2 3 2.2 5 0" fill="none" stroke="#785A43" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const FoxSvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    {/* Ears */}
    <path d="M18 39L16 14l19 15Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M21 34l-1-14 11 9Z" fill="#FFEDD5" />
    <path d="M62 39l2-25-19 15Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M59 34l1-14-11 9Z" fill="#FFEDD5" />
    {/* Head */}
    <path d="M40 66c-12 0-24-11-24-22 0-12 10-19 24-19s24 7 24 19c0 11-12 22-24 22Z" fill="#F97316" stroke="#9A3412" strokeWidth="2.4" />
    {/* Cream cheeks */}
    <path d="M16 44c6-2 15 0 24 11 9-11 18-13 24-11-2 11-13 22-24 22S18 55 16 44Z" fill="#FFF7ED" />
    {/* Eyes */}
    <circle cx="30" cy="43" r="3.4" fill="#292524" />
    <circle cx="31.2" cy="41.8" r="1.2" fill="#FFFFFF" />
    <circle cx="50" cy="43" r="3.4" fill="#292524" />
    <circle cx="51.2" cy="41.8" r="1.2" fill="#FFFFFF" />
    {/* Rosy spots */}
    <ellipse cx="23" cy="50" rx="3.8" ry="2.4" fill="#FDBA74" opacity="0.7" />
    <ellipse cx="57" cy="50" rx="3.8" ry="2.4" fill="#FDBA74" opacity="0.7" />
    {/* Nose & happy smile */}
    <ellipse cx="40" cy="54" rx="4.5" ry="3.2" fill="#292524" />
    <path d="M36 59c2.5 2 5.5 2 8 0" fill="none" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const HedgehogSvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    {/* Cozy spiky crown */}
    <path
      d="M15 47l-3-10 9-3 1-10 10 2 8-8 8 8 10-2 1 10 9 3-3 10c1 12-10 20-25 20S14 59 15 47Z"
      fill="#78350F"
      stroke="#451A03"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Tiny round ears */}
    <circle cx="24" cy="34" r="5.5" fill="#FDE68A" stroke="#78350F" strokeWidth="2" />
    <circle cx="56" cy="34" r="5.5" fill="#FDE68A" stroke="#78350F" strokeWidth="2" />
    {/* Face */}
    <path d="M21 48c0-10 8.5-17 19-17s19 7 19 17c0 10-8.5 16-19 16s-19-6-19-16Z" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.2" />
    {/* Cheeks */}
    <ellipse cx="27" cy="52" rx="4" ry="2.6" fill="#FBCFE8" opacity="0.85" />
    <ellipse cx="53" cy="52" rx="4" ry="2.6" fill="#FBCFE8" opacity="0.85" />
    {/* Eyes */}
    <circle cx="32" cy="46" r="3.3" fill="#292524" />
    <circle cx="33.1" cy="44.8" r="1.1" fill="#FFFFFF" />
    <circle cx="48" cy="46" r="3.3" fill="#292524" />
    <circle cx="49.1" cy="44.8" r="1.1" fill="#FFFFFF" />
    {/* Button nose & smile */}
    <circle cx="40" cy="52" r="3.5" fill="#451A03" />
    <path d="M36 57.2c2.2 2 5.8 2 8 0" fill="none" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const FrogSvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    {/* Eye bumps */}
    <circle cx="26" cy="27" r="10.5" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
    <circle cx="54" cy="27" r="10.5" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
    {/* Head */}
    <ellipse cx="40" cy="48" rx="25" ry="18" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
    {/* Soft cream tummy/chin */}
    <ellipse cx="40" cy="54" rx="16" ry="9" fill="#DCFCE7" />
    {/* Eyes */}
    <circle cx="26" cy="27" r="6" fill="#FFFFFF" />
    <circle cx="26.5" cy="27.5" r="3.3" fill="#1E293B" />
    <circle cx="27.7" cy="26.2" r="1.2" fill="#FFFFFF" />
    <circle cx="54" cy="27" r="6" fill="#FFFFFF" />
    <circle cx="53.5" cy="27.5" r="3.3" fill="#1E293B" />
    <circle cx="54.7" cy="26.2" r="1.2" fill="#FFFFFF" />
    {/* Rosy cheeks */}
    <ellipse cx="22" cy="49" rx="4.2" ry="2.7" fill="#F9A8D4" opacity="0.85" />
    <ellipse cx="58" cy="49" rx="4.2" ry="2.7" fill="#F9A8D4" opacity="0.85" />
    {/* Big happy smile */}
    <path d="M29 50c4.5 5 17.5 5 22 0" fill="none" stroke="#14532D" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

const SquirrelSvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    {/* Fluffy tail peeking behind */}
    <path
      d="M52 58c13-2 19-16 14-27-3-7-10-10-15-6-3 3-3 8 0 11 4 4 1 11-5 13Z"
      fill="#C2410C"
      stroke="#7C2D12"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Ears */}
    <ellipse cx="25" cy="26" rx="6" ry="9" transform="rotate(-12 25 26)" fill="#B45309" stroke="#78350F" strokeWidth="2.2" />
    <ellipse cx="47" cy="26" rx="6" ry="9" transform="rotate(12 47 26)" fill="#B45309" stroke="#78350F" strokeWidth="2.2" />
    {/* Head */}
    <ellipse cx="36" cy="45" rx="20" ry="18" fill="#D97706" stroke="#78350F" strokeWidth="2.4" />
    {/* Cream cheeks */}
    <ellipse cx="36" cy="52" rx="15" ry="9.5" fill="#FEF3C7" />
    {/* Eyes */}
    <circle cx="29" cy="42" r="3.2" fill="#292524" />
    <circle cx="30.1" cy="40.9" r="1.1" fill="#FFFFFF" />
    <circle cx="43" cy="42" r="3.2" fill="#292524" />
    <circle cx="44.1" cy="40.9" r="1.1" fill="#FFFFFF" />
    {/* Cheeks */}
    <ellipse cx="22" cy="49" rx="3.4" ry="2.2" fill="#FDBA74" opacity="0.85" />
    <ellipse cx="50" cy="49" rx="3.4" ry="2.2" fill="#FDBA74" opacity="0.85" />
    {/* Nose & toothy cute smile */}
    <ellipse cx="36" cy="48.5" rx="3.4" ry="2.5" fill="#451A03" />
    <path d="M31.5 53c2 2.2 7 2.2 9 0" fill="none" stroke="#78350F" strokeWidth="2.1" strokeLinecap="round" />
    <rect x="34.2" y="54.2" width="3.6" height="3.2" rx="1" fill="#FFFFFF" />
  </svg>
);

const OwlSvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    {/* Ear tufts */}
    <path d="M22 28L18 14l14 8Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M58 28l4-14-14 8Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2.2" strokeLinejoin="round" />
    {/* Body/Head */}
    <ellipse cx="40" cy="45" rx="23" ry="22" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2.4" />
    {/* Soft tummy */}
    <ellipse cx="40" cy="56" rx="14" ry="10" fill="#EDE9FE" />
    {/* Big owl eye circles */}
    <circle cx="30" cy="39" r="10.5" fill="#F5F3FF" stroke="#5B21B6" strokeWidth="2" />
    <circle cx="50" cy="39" r="10.5" fill="#F5F3FF" stroke="#5B21B6" strokeWidth="2" />
    {/* Pupils */}
    <circle cx="31" cy="39" r="4.5" fill="#1E1B4B" />
    <circle cx="32.5" cy="37.4" r="1.5" fill="#FFFFFF" />
    <circle cx="49" cy="39" r="4.5" fill="#1E1B4B" />
    <circle cx="50.5" cy="37.4" r="1.5" fill="#FFFFFF" />
    {/* Golden beak */}
    <path d="M35.5 46h9L40 53.5Z" fill="#FBBF24" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
    {/* Little feet */}
    <path d="M31 66v3M34 66l1 3M46 66l-1 3M49 66v3" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const PuppySvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    {/* Floppy ears */}
    <ellipse cx="18" cy="44" rx="8.5" ry="15" transform="rotate(14 18 44)" fill="#92400E" stroke="#451A03" strokeWidth="2.2" />
    <ellipse cx="62" cy="44" rx="8.5" ry="15" transform="rotate(-14 62 44)" fill="#92400E" stroke="#451A03" strokeWidth="2.2" />
    {/* Head */}
    <ellipse cx="40" cy="43" rx="21" ry="20" fill="#FCD34D" stroke="#B45309" strokeWidth="2.4" />
    {/* Cute brown eye patch */}
    <ellipse cx="50" cy="39" rx="9" ry="8" fill="#B45309" opacity="0.5" />
    {/* Muzzle */}
    <ellipse cx="40" cy="52" rx="11.5" ry="8.5" fill="#FFFBEB" />
    {/* Eyes */}
    <circle cx="31" cy="40" r="3.4" fill="#292524" />
    <circle cx="32.2" cy="38.8" r="1.2" fill="#FFFFFF" />
    <circle cx="49" cy="40" r="3.4" fill="#292524" />
    <circle cx="50.2" cy="38.8" r="1.2" fill="#FFFFFF" />
    {/* Nose & pink tongue */}
    <ellipse cx="40" cy="48.5" rx="4.5" ry="3.2" fill="#292524" />
    <path d="M35.5 53.5c2 2 7 2 9 0" fill="none" stroke="#78350F" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M38 55c0 3.8 4 3.8 4 0Z" fill="#FB7185" />
  </svg>
);

const DucklingSvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    {/* Cute little feather tuft */}
    <path d="M37 22c-1-6 4-8 6-3 2-3 6-1 4 4" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    {/* Head/Body */}
    <ellipse cx="40" cy="44" rx="22" ry="21" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.4" />
    {/* Soft rosy cheeks */}
    <ellipse cx="25" cy="48" rx="4.2" ry="2.7" fill="#FDBA74" opacity="0.85" />
    <ellipse cx="55" cy="48" rx="4.2" ry="2.7" fill="#FDBA74" opacity="0.85" />
    {/* Eyes */}
    <circle cx="31" cy="40" r="3.4" fill="#292524" />
    <circle cx="32.1" cy="38.8" r="1.2" fill="#FFFFFF" />
    <circle cx="49" cy="40" r="3.4" fill="#292524" />
    <circle cx="50.1" cy="38.8" r="1.2" fill="#FFFFFF" />
    {/* Cute smiling bill */}
    <path
      d="M30 48c0-3.5 20-3.5 20 0 0 4.5-4.5 7.5-10 7.5S30 52.5 30 48Z"
      fill="#FB923C"
      stroke="#C2410C"
      strokeWidth="2.2"
    />
    <path d="M34 48.5c3 1.5 9 1.5 12 0" fill="none" stroke="#9A3412" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const AnimalIllustration: React.FC<{
  type: AnimalType;
  className?: string;
}> = ({ type, className = 'w-14 h-14' }) => {
  switch (type) {
    case 'bunny':
      return <BunnySvg className={className} />;
    case 'fox':
      return <FoxSvg className={className} />;
    case 'hedgehog':
      return <HedgehogSvg className={className} />;
    case 'frog':
      return <FrogSvg className={className} />;
    case 'squirrel':
      return <SquirrelSvg className={className} />;
    case 'owl':
      return <OwlSvg className={className} />;
    case 'puppy':
      return <PuppySvg className={className} />;
    case 'duckling':
      return <DucklingSvg className={className} />;
  }
};

/* ---------------- 8 Harmless Garden Object Illustrations ---------------- */

const DaisySvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
    <path d="M36 40v21" stroke="#22C55E" strokeWidth="4.5" strokeLinecap="round" />
    <ellipse cx="29" cy="54" rx="6" ry="3.4" transform="rotate(-25 29 54)" fill="#4ADE80" stroke="#16A34A" strokeWidth="1.8" />
    <g transform="translate(36 30)">
      {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
        <ellipse
          key={deg}
          cx="0"
          cy="-12.5"
          rx="5.5"
          ry="8.5"
          transform={`rotate(${deg})`}
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.6"
        />
      ))}
      <circle cx="0" cy="0" r="8" fill="#FBBF24" stroke="#D97706" strokeWidth="1.8" />
      <circle cx="-2.2" cy="-2" r="2" fill="#FEF08A" />
    </g>
  </svg>
);

const WateringCanSvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
    {/* Handle */}
    <path d="M22 33c-8 0-8 18 0 18" fill="none" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" />
    {/* Spout */}
    <path d="M47 45l13-13" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
    <ellipse cx="61" cy="31" rx="3.5" ry="5.5" transform="rotate(-45 61 31)" fill="#0284C7" />
    {/* Water droplet */}
    <circle cx="64" cy="22" r="2" fill="#7DD3FC" />
    {/* Body */}
    <rect x="21" y="28" width="29" height="27" rx="6" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.4" />
    <rect x="24" y="33" width="23" height="5" rx="2.5" fill="#BAE6FD" opacity="0.65" />
    <path d="M27 28c0-9 17-9 17 0" fill="none" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const ButterflySvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
    <path d="M33 24l-4-8M39 24l4-8" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
    <ellipse cx="22" cy="32" rx="13" ry="11" transform="rotate(-20 22 32)" fill="#FB7185" stroke="#E11D48" strokeWidth="2" />
    <ellipse cx="50" cy="32" rx="13" ry="11" transform="rotate(20 50 32)" fill="#FB7185" stroke="#E11D48" strokeWidth="2" />
    <ellipse cx="24" cy="48" rx="9" ry="8" transform="rotate(15 24 48)" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
    <ellipse cx="48" cy="48" rx="9" ry="8" transform="rotate(-15 48 48)" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
    <circle cx="21" cy="31" r="3.5" fill="#FEF08A" opacity="0.85" />
    <circle cx="51" cy="31" r="3.5" fill="#FEF08A" opacity="0.85" />
    <rect x="33" y="23" width="6" height="29" rx="3" fill="#451A03" />
  </svg>
);

const StrawberrySvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
    <path d="M36 18v-5" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
    <path
      d="M36 59c-11 0-19-12-19-24 0-9 7-14 19-14s19 5 19 14c0 12-8 24-19 24Z"
      fill="#F43F5E"
      stroke="#BE123C"
      strokeWidth="2.4"
    />
    <path d="M22 25c4-4 10-4 14 0 4-4 10-4 14 0-3 4-9 4-14 1-5 3-11 3-14-1Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="29" cy="35" r="2" fill="#FEF08A" />
    <circle cx="43" cy="35" r="2" fill="#FEF08A" />
    <circle cx="36" cy="40" r="2" fill="#FEF08A" />
    <circle cx="30" cy="47" r="2" fill="#FEF08A" />
    <circle cx="42" cy="47" r="2" fill="#FEF08A" />
  </svg>
);

const MushroomSvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
    <rect x="27" y="38" width="18" height="20" rx="7" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.2" />
    <path
      d="M14 40c0-14 10-23 22-23s22 9 22 23c0 3-4 4-22 4s-22-1-22-4Z"
      fill="#EF4444"
      stroke="#B91C1C"
      strokeWidth="2.4"
    />
    <circle cx="27" cy="30" r="4" fill="#FFFFFF" />
    <circle cx="44" cy="27" r="4.5" fill="#FFFFFF" />
    <circle cx="37" cy="37" r="2.8" fill="#FFFFFF" />
  </svg>
);

const AcornSvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
    <path d="M36 21v-6" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
    <path
      d="M21 31h30c0 14-6 26-15 28-9-2-15-14-15-28Z"
      fill="#D97706"
      stroke="#92400E"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <ellipse cx="30" cy="40" rx="3" ry="6" fill="#FDE68A" opacity="0.45" />
    <path
      d="M17 31c0-8 8.5-12 19-12s19 4 19 12c0 2.5-3 3-19 3s-19-.5-19-3Z"
      fill="#78350F"
      stroke="#451A03"
      strokeWidth="2.4"
    />
    <path d="M25 24l12 8M35 22l12 9M45 24l-12 8" stroke="#92400E" strokeWidth="1.6" opacity="0.6" />
  </svg>
);

const PebbleSvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
    <path d="M38 35v-10M38 28c-4-5-9-5-10-1 3 3 7 3 10 1ZM38 28c4-5 9-5 10-1-3 3-7 3-10 1Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx="31" cy="48" rx="17" ry="11" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.3" />
    <ellipse cx="26" cy="44" rx="6" ry="3" fill="#F1F5F9" opacity="0.85" />
    <ellipse cx="47" cy="52" rx="11" ry="7.5" fill="#94A3B8" stroke="#475569" strokeWidth="2.2" />
  </svg>
);

const SnailSvg: React.FC<GraphicProps> = ({ className }) => (
  <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
    {/* Little feelers */}
    <path d="M51 35l3-7M56 36l5-6" stroke="#D97706" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="54.5" cy="27" r="2.2" fill="#292524" />
    <circle cx="61.5" cy="29" r="2.2" fill="#292524" />
    {/* Soft snail body */}
    <path d="M16 53h38c6 0 7-15 1-16-4-.5-6 3-8 6H20c-5 0-6 10-4 10Z" fill="#FDE68A" stroke="#B45309" strokeWidth="2.2" strokeLinejoin="round" />
    {/* Spiral shell */}
    <circle cx="31" cy="39" r="14" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.4" />
    <path d="M31 39c0-4 5-4 5 0 0 6-9 6-9 0 0-8 12-8 12-1" fill="none" stroke="#9A3412" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const GardenObjectIllustration: React.FC<{
  type: GardenObjectType;
  className?: string;
}> = ({ type, className = 'w-12 h-12' }) => {
  switch (type) {
    case 'daisy':
      return <DaisySvg className={className} />;
    case 'watering-can':
      return <WateringCanSvg className={className} />;
    case 'butterfly':
      return <ButterflySvg className={className} />;
    case 'strawberry':
      return <StrawberrySvg className={className} />;
    case 'mushroom':
      return <MushroomSvg className={className} />;
    case 'acorn':
      return <AcornSvg className={className} />;
    case 'pebble':
      return <PebbleSvg className={className} />;
    case 'snail':
      return <SnailSvg className={className} />;
  }
};

/** Small unrevealed animal silhouette placeholder shown in the "3 hidden friends" tracker */
export const HiddenFriendSilhouette: React.FC<GraphicProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <ellipse cx="14" cy="18" rx="4.5" ry="6" transform="rotate(-18 14 18)" fill="currentColor" />
    <ellipse cx="22" cy="11" rx="4.2" ry="5.8" transform="rotate(-5 22 11)" fill="currentColor" />
    <ellipse cx="31" cy="12" rx="4.2" ry="5.8" transform="rotate(8 31 12)" fill="currentColor" />
    <ellipse cx="38" cy="20" rx="4.4" ry="5.6" transform="rotate(22 38 20)" fill="currentColor" />
    <path
      d="M25 21c-6.5 0-11.5 6-11.2 11.8.3 4.2 3.8 6.7 7 6.7 1.7 0 2.9-.7 4.2-.7s2.5.7 4.2.7c3.2 0 6.7-2.5 7-6.7C36.5 27 31.5 21 25 21Z"
      fill="currentColor"
    />
  </svg>
);
