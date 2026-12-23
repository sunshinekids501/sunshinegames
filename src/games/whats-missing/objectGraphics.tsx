import React from 'react';
import { ObjectId } from './whatsMissingEngine';

interface SvgProps {
  className?: string;
}

const CatSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M19 37L17 15l17 13Z" fill="#FB923C" stroke="#C2410C" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M22 31l-1-10 9 7Z" fill="#FED7AA" />
    <path d="M61 37l2-22-17 13Z" fill="#FB923C" stroke="#C2410C" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M58 31l1-10-9 7Z" fill="#FED7AA" />
    <ellipse cx="40" cy="46" rx="23" ry="19" fill="#FB923C" stroke="#C2410C" strokeWidth="2.4" />
    <path d="M35 28l5 7 5-7" fill="none" stroke="#EA580C" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="31" cy="44" r="3.4" fill="#292524" />
    <circle cx="32.2" cy="42.8" r="1.1" fill="#FFF" />
    <circle cx="49" cy="44" r="3.4" fill="#292524" />
    <circle cx="50.2" cy="42.8" r="1.1" fill="#FFF" />
    <path d="M36.5 50.5c0-2 7-2 7 0 0 2-3.5 3.6-3.5 3.6s-3.5-1.6-3.5-3.6Z" fill="#FB7185" />
    <path d="M35 55.5c2 2 3.5 2 5 0 1.5 2 3 2 5 0" fill="none" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M12 48l12 2M12 54l12-1M68 48l-12 2M68 54l-12-1" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const DuckSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M17 48c-5 0-6-8-1-9 5-1 8 4 12 3 3-9 29-7 32 4 5 1 6 15-8 18H28c-9 0-12-9-11-16Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.4" strokeLinejoin="round" />
    <circle cx="48" cy="30" r="15" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.4" />
    <path d="M61 28c7 0 9 5 4 8-3 2-8 1-8-3 0-3 2-5 4-5Z" fill="#FB923C" stroke="#C2410C" strokeWidth="2.2" />
    <circle cx="51" cy="26" r="3" fill="#292524" />
    <circle cx="52" cy="25" r="1" fill="#FFF" />
    <ellipse cx="44" cy="33" rx="3.2" ry="2" fill="#FDBA74" opacity="0.85" />
    <path d="M31 48c5-2 11 0 13 5-5 4-12 3-15-2" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const FrogSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <circle cx="26" cy="26" r="10.5" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
    <circle cx="54" cy="26" r="10.5" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
    <ellipse cx="40" cy="48" rx="25" ry="18" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
    <ellipse cx="40" cy="54" rx="16" ry="8.5" fill="#DCFCE7" />
    <circle cx="26" cy="26" r="5.5" fill="#FFF" />
    <circle cx="26.5" cy="26.5" r="3" fill="#1E293B" />
    <circle cx="54" cy="26" r="5.5" fill="#FFF" />
    <circle cx="53.5" cy="26.5" r="3" fill="#1E293B" />
    <ellipse cx="22" cy="48" rx="4" ry="2.5" fill="#F9A8D4" opacity="0.85" />
    <ellipse cx="58" cy="48" rx="4" ry="2.5" fill="#F9A8D4" opacity="0.85" />
    <path d="M29 50c4.5 5 17.5 5 22 0" fill="none" stroke="#14532D" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

const TurtleSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <ellipse cx="24" cy="56" rx="6" ry="5" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" />
    <ellipse cx="49" cy="56" rx="6" ry="5" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" />
    <circle cx="62" cy="43" r="10" fill="#4ADE80" stroke="#15803D" strokeWidth="2.3" />
    <circle cx="65" cy="40" r="2.2" fill="#1E293B" />
    <path d="M58 47c2 1.8 5 1.8 7 0" fill="none" stroke="#14532D" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12 52c0-17 11-26 25-26s23 9 23 26Z" fill="#14B8A6" stroke="#0F766E" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M23 51l6-11h14l6 11M29 40l-5-10M43 40l5-10" fill="none" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M11 52h50" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const LadybugSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M32 22l-5-7M48 22l5-7" stroke="#292524" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M19 42h-6M18 52h-5M61 42h6M62 52h5" stroke="#292524" strokeWidth="2.6" strokeLinecap="round" />
    <ellipse cx="40" cy="46" rx="21" ry="20" fill="#EF4444" stroke="#991B1B" strokeWidth="2.4" />
    <path d="M22 36c0-11 8-17 18-17s18 6 18 17Z" fill="#292524" />
    <circle cx="33" cy="28" r="2.6" fill="#FFF" />
    <circle cx="47" cy="28" r="2.6" fill="#FFF" />
    <path d="M40 36v30" stroke="#292524" strokeWidth="3" strokeLinecap="round" />
    <circle cx="29" cy="46" r="4" fill="#292524" />
    <circle cx="31" cy="57" r="3" fill="#292524" />
    <circle cx="51" cy="46" r="4" fill="#292524" />
    <circle cx="49" cy="57" r="3" fill="#292524" />
  </svg>
);

const AppleSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M40 24c0-7 2-11 5-13" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
    <ellipse cx="51" cy="18" rx="9" ry="5" transform="rotate(-24 51 18)" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" />
    <path
      d="M40 27c-6-5-22-4-22 16 0 16 11 26 19 24 2-.6 4-.6 6 0 8 2 19-8 19-24 0-20-16-21-22-16Z"
      fill="#EF4444"
      stroke="#B91C1C"
      strokeWidth="2.5"
    />
    <path d="M27 36c-2 5-2 10 0 14" fill="none" stroke="#FCA5A5" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
  </svg>
);

const BananaSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path
      d="M54 14c7 14 2 41-21 50-10 4-20 3-21-2 11 1 24-7 31-20 5-10 5-20 4-27Z"
      fill="#FDE047"
      stroke="#CA8A04"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <path d="M47 16l6-4 3 4" fill="#92400E" stroke="#78350F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="13" cy="61" r="2.8" fill="#78350F" />
    <path d="M45 27c-1 9-6 19-16 26" fill="none" stroke="#FEF9C3" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
  </svg>
);

const StrawberrySvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M40 20v-6" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
    <path
      d="M40 66c-13 0-22-14-22-27 0-11 8-17 22-17s22 6 22 17c0 13-9 27-22 27Z"
      fill="#F43F5E"
      stroke="#BE123C"
      strokeWidth="2.5"
    />
    <path d="M23 26c5-5 11-5 17 0 6-5 12-5 17 0-4 5-11 5-17 1-6 4-13 4-17-1Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" strokeLinejoin="round" />
    <circle cx="31" cy="38" r="2.3" fill="#FEF08A" />
    <circle cx="49" cy="38" r="2.3" fill="#FEF08A" />
    <circle cx="40" cy="44" r="2.3" fill="#FEF08A" />
    <circle cx="33" cy="52" r="2.3" fill="#FEF08A" />
    <circle cx="47" cy="52" r="2.3" fill="#FEF08A" />
  </svg>
);

const CupcakeSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M22 44h36l-5 21H27Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M31 44l2 21M40 44v21M49 44l-2 21" stroke="#EA580C" strokeWidth="2" opacity="0.6" />
    <path
      d="M17 44c0-9 8-14 14-14 1-8 7-13 13-11 9-1 14 6 14 13 6 2 8 12 0 14H22c-3 0-5-1-5-2Z"
      fill="#F9A8D4"
      stroke="#BE185D"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <circle cx="40" cy="16" r="6.5" fill="#EF4444" stroke="#991B1B" strokeWidth="2.2" />
    <circle cx="30" cy="36" r="2.2" fill="#38BDF8" />
    <circle cx="49" cy="34" r="2.2" fill="#FDE047" />
    <circle cx="40" cy="39" r="2.2" fill="#4ADE80" />
  </svg>
);

const CarrotSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M49 23c2-9 9-13 14-9-2 6-6 9-12 11ZM46 21c-2-9 2-15 8-12 1 6-1 10-6 13ZM52 27c8-4 15 0 14 6-6 2-11 0-14-4Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" strokeLinejoin="round" />
    <path
      d="M49 22c-6-4-11-1-14 4L16 61c-2 4 2 8 6 6l35-19c5-3 7-9 3-14Z"
      fill="#F97316"
      stroke="#C2410C"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path d="M36 33l8 8M29 45l6 6M22 54l4 4" stroke="#FED7AA" strokeWidth="2.8" strokeLinecap="round" opacity="0.8" />
  </svg>
);

const BallSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <circle cx="40" cy="40" r="25" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.6" />
    <path d="M40 15c10 9 10 41 0 50-10-9-10-41 0-50Z" fill="#FDE047" stroke="#0369A1" strokeWidth="2" />
    <path d="M16 34c9 4 39 4 48 0" fill="none" stroke="#EF4444" strokeWidth="7" opacity="0.9" />
    <circle cx="40" cy="36" r="6" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
  </svg>
);

const CarSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M22 40l6-14h24l7 14Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.4" strokeLinejoin="round" />
    <rect x="11" y="39" width="58" height="18" rx="8" fill="#EF4444" stroke="#991B1B" strokeWidth="2.4" />
    <rect x="61" y="44" width="6" height="5" rx="2" fill="#FEF08A" />
    <circle cx="25" cy="57" r="8.5" fill="#334155" stroke="#0F172A" strokeWidth="2.4" />
    <circle cx="25" cy="57" r="3.2" fill="#E2E8F0" />
    <circle cx="55" cy="57" r="8.5" fill="#334155" stroke="#0F172A" strokeWidth="2.4" />
    <circle cx="55" cy="57" r="3.2" fill="#E2E8F0" />
  </svg>
);

const RobotSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M40 24v-9" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="40" cy="13" r="5" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
    <rect x="14" y="36" width="7" height="14" rx="3.5" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
    <rect x="59" y="36" width="7" height="14" rx="3.5" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
    <rect x="20" y="24" width="40" height="39" rx="10" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="2.5" />
    <circle cx="32" cy="40" r="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2" />
    <circle cx="32" cy="40" r="2.8" fill="#1E293B" />
    <circle cx="48" cy="40" r="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2" />
    <circle cx="48" cy="40" r="2.8" fill="#1E293B" />
    <rect x="30" y="51" width="20" height="6" rx="3" fill="#FEF08A" stroke="#1E3A8A" strokeWidth="2" />
  </svg>
);

const KiteSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M40 53c-2 6 8 9 5 16" fill="none" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M41 61l-5-3v6ZM44 65l5-3v6Z" fill="#FB7185" />
    <path d="M40 12L61 33 40 54 19 33Z" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M40 12L61 33 40 33Z" fill="#F472B6" />
    <path d="M40 54L19 33 40 33Z" fill="#FBBF24" />
    <path d="M40 12v42M19 33h42" stroke="#6B21A8" strokeWidth="2" />
  </svg>
);

const DrumSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M22 18l17 13M58 18L41 31" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="22" cy="17" r="3.5" fill="#FDE047" stroke="#B45309" strokeWidth="1.8" />
    <circle cx="58" cy="17" r="3.5" fill="#FDE047" stroke="#B45309" strokeWidth="1.8" />
    <path d="M16 33v23c0 7 48 7 48 0V33Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
    <path d="M17 44l11 12 12-13 12 13 11-12" fill="none" stroke="#FDE047" strokeWidth="3.2" strokeLinejoin="round" />
    <ellipse cx="40" cy="33" rx="24" ry="8" fill="#FEF3C7" stroke="#991B1B" strokeWidth="2.5" />
  </svg>
);

const SunSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
      <path
        key={deg}
        d="M40 10v7"
        transform={`rotate(${deg} 40 40)`}
        stroke="#F59E0B"
        strokeWidth="5"
        strokeLinecap="round"
      />
    ))}
    <circle cx="40" cy="40" r="19" fill="#FDE047" stroke="#D97706" strokeWidth="2.5" />
    <circle cx="33" cy="38" r="2.6" fill="#78350F" />
    <circle cx="47" cy="38" r="2.6" fill="#78350F" />
    <path d="M33 45c3.5 4 10.5 4 14 0" fill="none" stroke="#92400E" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

const RainbowSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M14 54c0-15 11-27 26-27s26 12 26 27" fill="none" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
    <path d="M20 54c0-11 9-21 20-21s20 10 20 21" fill="none" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
    <path d="M26 54c0-8 6-15 14-15s14 7 14 15" fill="none" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" />
    <path d="M32 54c0-5 4-9 8-9s8 4 8 9" fill="none" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />
    <circle cx="17" cy="56" r="7.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <circle cx="24" cy="57" r="6" fill="#FFFFFF" />
    <circle cx="63" cy="56" r="7.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <circle cx="56" cy="57" r="6" fill="#FFFFFF" />
  </svg>
);

const StarSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path
      d="M40 13l8.5 17.5L68 33.4 54 47l3.2 19.3L40 57.2 22.8 66.3 26 47 12 33.4l19.5-2.9Z"
      fill="#FDE047"
      stroke="#CA8A04"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <circle cx="34" cy="40" r="2.4" fill="#78350F" />
    <circle cx="46" cy="40" r="2.4" fill="#78350F" />
    <path d="M35 46c2.5 2.5 7.5 2.5 10 0" fill="none" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const FlowerSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M40 43v23" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="32" cy="57" rx="7" ry="4" transform="rotate(-24 32 57)" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
    <g transform="translate(40 31)">
      {[0, 60, 120, 180, 240, 300].map(deg => (
        <ellipse
          key={deg}
          cx="0"
          cy="-12.5"
          rx="6.8"
          ry="9"
          transform={`rotate(${deg})`}
          fill="#F9A8D4"
          stroke="#DB2777"
          strokeWidth="2"
        />
      ))}
      <circle cx="0" cy="0" r="8.5" fill="#FDE047" stroke="#D97706" strokeWidth="2" />
    </g>
  </svg>
);

const UmbrellaSvg: React.FC<SvgProps> = ({ className }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M40 16v42c0 6-9 6-9 0" fill="none" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
    <path
      d="M12 40c0-16 12-24 28-24s28 8 28 24c-5-4-10-4-14 0-5-4-9-4-14 0-5-4-9-4-14 0-4-4-9-4-14 0Z"
      fill="#2DD4BF"
      stroke="#0F766E"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path d="M40 16c-6 7-10 15-10 24M40 16c6 7 10 15 10 24" fill="none" stroke="#0F766E" strokeWidth="2" />
    <circle cx="40" cy="14" r="3" fill="#0F766E" />
  </svg>
);

export const GameObjectIllustration: React.FC<{
  id: ObjectId;
  className?: string;
}> = ({ id, className = 'w-14 h-14' }) => {
  switch (id) {
    case 'cat':
      return <CatSvg className={className} />;
    case 'duck':
      return <DuckSvg className={className} />;
    case 'frog':
      return <FrogSvg className={className} />;
    case 'turtle':
      return <TurtleSvg className={className} />;
    case 'ladybug':
      return <LadybugSvg className={className} />;
    case 'apple':
      return <AppleSvg className={className} />;
    case 'banana':
      return <BananaSvg className={className} />;
    case 'strawberry':
      return <StrawberrySvg className={className} />;
    case 'cupcake':
      return <CupcakeSvg className={className} />;
    case 'carrot':
      return <CarrotSvg className={className} />;
    case 'ball':
      return <BallSvg className={className} />;
    case 'car':
      return <CarSvg className={className} />;
    case 'robot':
      return <RobotSvg className={className} />;
    case 'kite':
      return <KiteSvg className={className} />;
    case 'drum':
      return <DrumSvg className={className} />;
    case 'sun':
      return <SunSvg className={className} />;
    case 'rainbow':
      return <RainbowSvg className={className} />;
    case 'star':
      return <StarSvg className={className} />;
    case 'flower':
      return <FlowerSvg className={className} />;
    case 'umbrella':
      return <UmbrellaSvg className={className} />;
  }
};
