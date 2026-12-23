import React from 'react';
import { AnimalId } from './animalCluesData';

interface ExtraAnimalProps {
  animalId: AnimalId;
  className?: string;
}

export const ExtraAnimalIllustration: React.FC<ExtraAnimalProps> = ({
  animalId,
  className = 'w-28 h-28'
}) => {
  switch (animalId) {
    case 'sheep':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Sheep">
          <circle cx="80" cy="80" r="72" fill="#ECFDF5" />
          {/* Ears */}
          <ellipse cx="46" cy="70" rx="14" ry="8" transform="rotate(-22 46 70)" fill="#475569" />
          <ellipse cx="114" cy="70" rx="14" ry="8" transform="rotate(22 114 70)" fill="#475569" />
          {/* Fluffy wool ring */}
          <circle cx="52" cy="54" r="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="80" cy="44" r="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="108" cy="54" r="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="48" cy="88" r="19" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="112" cy="88" r="19" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="64" cy="112" r="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="96" cy="112" r="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="80" cy="96" r="34" fill="#FFFFFF" />
          {/* Face */}
          <ellipse cx="80" cy="82" rx="28" ry="26" fill="#475569" />
          {/* Top tuft */}
          <circle cx="68" cy="54" r="11" fill="#FFFFFF" />
          <circle cx="82" cy="50" r="12" fill="#FFFFFF" />
          <circle cx="94" cy="56" r="10" fill="#FFFFFF" />
          {/* Eyes */}
          <circle cx="69" cy="78" r="4.8" fill="#0F172A" />
          <circle cx="70.6" cy="76.4" r="1.7" fill="#FFFFFF" />
          <circle cx="91" cy="78" r="4.8" fill="#0F172A" />
          <circle cx="92.6" cy="76.4" r="1.7" fill="#FFFFFF" />
          {/* Nose & cheeks */}
          <circle cx="59" cy="88" r="5" fill="#F9A8D4" opacity="0.55" />
          <circle cx="101" cy="88" r="5" fill="#F9A8D4" opacity="0.55" />
          <path d="M74 90 Q80 96 86 90" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" fill="none" />
          <ellipse cx="80" cy="86" rx="4.5" ry="3" fill="#FDA4AF" />
        </svg>
      );

    case 'horse':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Horse">
          <circle cx="80" cy="80" r="72" fill="#FEF3C7" />
          {/* Ears */}
          <path d="M54 50 L48 22 L70 40 Z" fill="#92400E" />
          <path d="M55 44 L52 30 L64 40 Z" fill="#FDE68A" />
          <path d="M106 50 L112 22 L90 40 Z" fill="#92400E" />
          <path d="M105 44 L108 30 L96 40 Z" fill="#FDE68A" />
          {/* Neck */}
          <path d="M56 142 L60 92 L100 92 L106 142 Z" fill="#92400E" />
          {/* Fluffy dark mane */}
          <path d="M68 30 C44 40, 42 74, 52 104 L68 96 C60 72, 64 50, 78 36 Z" fill="#451A03" />
          {/* Head */}
          <ellipse cx="80" cy="70" rx="30" ry="32" fill="#B45309" />
          {/* Forelock hair */}
          <path d="M70 36 Q84 28 96 42 Q84 44 74 52 Z" fill="#451A03" />
          {/* Cream blaze & muzzle */}
          <path d="M74 44 L86 44 L88 84 L72 84 Z" fill="#FFFBEB" opacity="0.85" />
          <ellipse cx="80" cy="96" rx="22" ry="16" fill="#FDE68A" />
          {/* Eyes */}
          <circle cx="65" cy="66" r="5" fill="#0F172A" />
          <circle cx="66.6" cy="64.4" r="1.8" fill="#FFFFFF" />
          <circle cx="95" cy="66" r="5" fill="#0F172A" />
          <circle cx="96.6" cy="64.4" r="1.8" fill="#FFFFFF" />
          {/* Nostrils & smile */}
          <circle cx="71" cy="93" r="3" fill="#78350F" />
          <circle cx="89" cy="93" r="3" fill="#78350F" />
          <path d="M71 102 Q80 109 89 102" stroke="#78350F" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'zebra':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Zebra">
          <circle cx="80" cy="80" r="72" fill="#F1F5F9" />
          {/* Ears */}
          <path d="M54 48 L46 22 L68 38 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M106 48 L114 22 L92 38 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          {/* Mane */}
          <path d="M72 22 L88 22 L84 44 L76 44 Z" fill="#0F172A" />
          {/* Neck */}
          <path d="M58 142 L62 94 L98 94 L104 142 Z" fill="#FFFFFF" />
          <path d="M60 108 L84 112 M100 116 L76 122 M60 130 L96 132" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
          {/* Head */}
          <ellipse cx="80" cy="70" rx="29" ry="31" fill="#FFFFFF" />
          {/* Stripes */}
          <path d="M54 58 L70 62 M52 72 L66 74 M106 58 L90 62 M108 72 L94 74 M74 42 L80 56 L86 42" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          {/* Muzzle */}
          <ellipse cx="80" cy="96" rx="21" ry="15" fill="#1E293B" />
          {/* Eyes */}
          <circle cx="66" cy="68" r="4.8" fill="#0F172A" />
          <circle cx="67.5" cy="66.5" r="1.7" fill="#FFFFFF" />
          <circle cx="94" cy="68" r="4.8" fill="#0F172A" />
          <circle cx="95.5" cy="66.5" r="1.7" fill="#FFFFFF" />
          {/* Nostrils & smile */}
          <circle cx="72" cy="93" r="2.6" fill="#CBD5E1" />
          <circle cx="88" cy="93" r="2.6" fill="#CBD5E1" />
          <path d="M72 102 Q80 108 88 102" stroke="#E2E8F0" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'hippo':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Hippo">
          <circle cx="80" cy="80" r="72" fill="#EDE9FE" />
          {/* Round tiny ears */}
          <circle cx="52" cy="46" r="12" fill="#8B5CF6" />
          <circle cx="52" cy="46" r="6" fill="#FBCFE8" />
          <circle cx="108" cy="46" r="12" fill="#8B5CF6" />
          <circle cx="108" cy="46" r="6" fill="#FBCFE8" />
          {/* Upper head */}
          <ellipse cx="80" cy="68" rx="34" ry="28" fill="#A78BFA" />
          {/* Big chunky snout */}
          <ellipse cx="80" cy="100" rx="44" ry="28" fill="#C4B5FD" stroke="#7C3AED" strokeWidth="2.5" />
          {/* Eyes */}
          <circle cx="64" cy="62" r="5" fill="#1E1B4B" />
          <circle cx="65.6" cy="60.4" r="1.8" fill="#FFFFFF" />
          <circle cx="96" cy="62" r="5" fill="#1E1B4B" />
          <circle cx="97.6" cy="60.4" r="1.8" fill="#FFFFFF" />
          {/* Cute wide nostrils */}
          <ellipse cx="64" cy="92" rx="6" ry="4.5" fill="#5B21B6" />
          <ellipse cx="96" cy="92" rx="6" ry="4.5" fill="#5B21B6" />
          {/* Happy smile & two square teeth */}
          <path d="M56 108 Q80 120 104 108" stroke="#4C1D95" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <rect x="65" y="109" width="8" height="8" rx="2" fill="#FFFFFF" />
          <rect x="87" y="109" width="8" height="8" rx="2" fill="#FFFFFF" />
        </svg>
      );

    case 'koala':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Koala">
          <circle cx="80" cy="80" r="72" fill="#DCFCE7" />
          {/* Huge fluffy ears */}
          <circle cx="36" cy="64" r="24" fill="#94A3B8" />
          <circle cx="38" cy="66" r="14" fill="#F1F5F9" />
          <circle cx="124" cy="64" r="24" fill="#94A3B8" />
          <circle cx="122" cy="66" r="14" fill="#F1F5F9" />
          {/* Head */}
          <ellipse cx="80" cy="84" rx="40" ry="36" fill="#CBD5E1" />
          {/* Cute cheek fluff */}
          <circle cx="52" cy="96" r="10" fill="#F1F5F9" />
          <circle cx="108" cy="96" r="10" fill="#F1F5F9" />
          {/* Eyes */}
          <circle cx="62" cy="76" r="5" fill="#0F172A" />
          <circle cx="63.6" cy="74.4" r="1.8" fill="#FFFFFF" />
          <circle cx="98" cy="76" r="5" fill="#0F172A" />
          <circle cx="99.6" cy="74.4" r="1.8" fill="#FFFFFF" />
          {/* Signature big oval nose */}
          <ellipse cx="80" cy="90" rx="11" ry="15" fill="#1E293B" />
          <ellipse cx="77" cy="84" rx="3" ry="4.5" fill="#475569" opacity="0.7" />
          {/* Little smile */}
          <path d="M72 108 Q80 114 88 108" stroke="#334155" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'parrot':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Parrot">
          <circle cx="80" cy="80" r="72" fill="#FEF9C3" />
          {/* Feather crest */}
          <path d="M68 34 Q64 16 78 24 Q82 12 90 26 Q98 18 96 36 Z" fill="#EF4444" />
          {/* Colorful wings */}
          <ellipse cx="46" cy="104" rx="18" ry="32" transform="rotate(18 46 104)" fill="#2563EB" />
          <ellipse cx="114" cy="104" rx="18" ry="32" transform="rotate(-18 114 104)" fill="#22C55E" />
          {/* Body */}
          <ellipse cx="80" cy="98" rx="34" ry="38" fill="#EF4444" />
          <ellipse cx="80" cy="108" rx="22" ry="24" fill="#FDE047" />
          {/* Head */}
          <circle cx="80" cy="60" r="28" fill="#EF4444" />
          {/* White eye rings */}
          <circle cx="67" cy="57" r="9.5" fill="#FFFFFF" />
          <circle cx="67" cy="57" r="4.5" fill="#0F172A" />
          <circle cx="68.5" cy="55.5" r="1.6" fill="#FFFFFF" />
          <circle cx="93" cy="57" r="9.5" fill="#FFFFFF" />
          <circle cx="93" cy="57" r="4.5" fill="#0F172A" />
          <circle cx="94.5" cy="55.5" r="1.6" fill="#FFFFFF" />
          {/* Curved beak */}
          <path d="M69 66 Q80 62 91 66 Q88 86 78 88 Q75 76 69 66 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );

    case 'dolphin':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Dolphin">
          <circle cx="80" cy="80" r="72" fill="#E0F2FE" />
          {/* Water splash */}
          <path d="M24 124 Q52 110 80 124 Q108 110 136 124" stroke="#38BDF8" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Dorsal fin */}
          <path d="M68 48 Q74 22 92 44 Z" fill="#0284C7" />
          {/* Tail fluke */}
          <path d="M24 98 Q12 80 28 84 Q34 94 40 94 Q34 106 20 112 Z" fill="#0284C7" />
          {/* Flipper */}
          <ellipse cx="78" cy="108" rx="18" ry="8" transform="rotate(32 78 108)" fill="#0284C7" />
          {/* Curved jumping body */}
          <path
            d="M32 96 C46 48, 108 42, 126 84 C138 86, 144 92, 140 98 C134 102, 124 98, 114 96 C92 114, 54 114, 32 96 Z"
            fill="#38BDF8"
            stroke="#0284C7"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Belly curve */}
          <path d="M52 100 C74 108, 100 104, 118 92 C102 90, 74 90, 52 100 Z" fill="#E0F2FE" />
          {/* Eye & smile */}
          <circle cx="110" cy="74" r="4.5" fill="#0F172A" />
          <circle cx="111.5" cy="72.5" r="1.6" fill="#FFFFFF" />
          <path d="M118 91 Q128 95 136 92" stroke="#0C4A6E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'octopus':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Octopus">
          <circle cx="80" cy="80" r="72" fill="#F5F3FF" />
          {/* Curly arms */}
          <path d="M44 96 C26 108, 22 132, 38 130 C48 128, 46 116, 42 116" fill="none" stroke="#9333EA" strokeWidth="14" strokeLinecap="round" />
          <path d="M62 104 C54 124, 50 138, 64 138" fill="none" stroke="#A855F7" strokeWidth="13" strokeLinecap="round" />
          <path d="M98 104 C106 124, 110 138, 96 138" fill="none" stroke="#A855F7" strokeWidth="13" strokeLinecap="round" />
          <path d="M116 96 C134 108, 138 132, 122 130 C112 128, 114 116, 118 116" fill="none" stroke="#9333EA" strokeWidth="14" strokeLinecap="round" />
          {/* Big round head */}
          <ellipse cx="80" cy="70" rx="40" ry="38" fill="#A855F7" />
          {/* Cute forehead spots */}
          <circle cx="62" cy="48" r="5" fill="#D8B4FE" />
          <circle cx="98" cy="46" r="4" fill="#D8B4FE" />
          <circle cx="86" cy="40" r="3.5" fill="#D8B4FE" />
          {/* Eyes */}
          <circle cx="66" cy="74" r="6" fill="#FFFFFF" />
          <circle cx="66" cy="74" r="3.5" fill="#0F172A" />
          <circle cx="94" cy="74" r="6" fill="#FFFFFF" />
          <circle cx="94" cy="74" r="3.5" fill="#0F172A" />
          {/* Rosy cheeks & O smile */}
          <circle cx="54" cy="84" r="5" fill="#F9A8D4" opacity="0.65" />
          <circle cx="106" cy="84" r="5" fill="#F9A8D4" opacity="0.65" />
          <path d="M72 88 Q80 96 88 88" stroke="#581C87" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'crab':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Crab">
          <circle cx="80" cy="80" r="72" fill="#FFF1F2" />
          {/* Legs */}
          <path d="M40 94 L20 108 M44 106 L26 122 M120 94 L140 108 M116 106 L134 122" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
          {/* Arms & claws */}
          <path d="M46 72 L30 52" stroke="#DC2626" strokeWidth="8" strokeLinecap="round" />
          <path d="M18 42 C18 26, 44 26, 42 46 L34 38 L28 48 C22 48, 18 46, 18 42 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.2" />
          <path d="M114 72 L130 52" stroke="#DC2626" strokeWidth="8" strokeLinecap="round" />
          <path d="M142 42 C142 26, 116 26, 118 46 L126 38 L132 48 C138 48, 142 46, 142 42 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.2" />
          {/* Eye stalks */}
          <line x1="66" y1="68" x2="62" y2="48" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
          <line x1="94" y1="68" x2="98" y2="48" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
          <circle cx="62" cy="46" r="8" fill="#FFFFFF" stroke="#991B1B" strokeWidth="2" />
          <circle cx="62" cy="46" r="4" fill="#0F172A" />
          <circle cx="98" cy="46" r="8" fill="#FFFFFF" stroke="#991B1B" strokeWidth="2" />
          <circle cx="98" cy="46" r="4" fill="#0F172A" />
          {/* Shell body */}
          <ellipse cx="80" cy="92" rx="44" ry="30" fill="#EF4444" stroke="#B91C1C" strokeWidth="2.5" />
          <ellipse cx="80" cy="100" rx="28" ry="12" fill="#FCA5A5" opacity="0.55" />
          {/* Smile */}
          <path d="M68 92 Q80 102 92 92" stroke="#7F1D1D" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'shark':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Shark">
          <circle cx="80" cy="80" r="72" fill="#DBEAFE" />
          {/* Top dorsal fin */}
          <path d="M66 56 L82 20 L98 56 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Side fins */}
          <path d="M36 92 L18 112 L48 106 Z" fill="#3B82F6" />
          <path d="M124 92 L142 112 L112 106 Z" fill="#3B82F6" />
          {/* Body */}
          <ellipse cx="80" cy="90" rx="46" ry="42" fill="#60A5FA" stroke="#2563EB" strokeWidth="2.5" />
          {/* Soft white belly */}
          <path d="M40 96 C46 128, 114 128, 120 96 C100 106, 60 106, 40 96 Z" fill="#FFFFFF" />
          {/* Friendly eyes */}
          <circle cx="58" cy="76" r="5" fill="#0F172A" />
          <circle cx="59.6" cy="74.4" r="1.8" fill="#FFFFFF" />
          <circle cx="102" cy="76" r="5" fill="#0F172A" />
          <circle cx="103.6" cy="74.4" r="1.8" fill="#FFFFFF" />
          {/* Cute goofy toothy grin */}
          <path d="M54 98 Q80 118 106 98 Z" fill="#1E3A8A" />
          <path d="M64 100 L68 107 L72 101 M76 102 L80 109 L84 102 M88 101 L92 107 L96 100" fill="#FFFFFF" />
        </svg>
      );

    case 'seahorse':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Seahorse">
          <circle cx="80" cy="80" r="72" fill="#CCFBF1" />
          {/* Back fin */}
          <path d="M56 70 Q36 80 54 96 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.2" />
          {/* Head crest */}
          <path d="M72 30 Q68 18 80 22 Q88 14 92 26 Q102 22 98 34 Z" fill="#F97316" />
          {/* Snout */}
          <path d="M98 46 L122 48 L120 58 L96 58 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Body + curled tail */}
          <path
            d="M84 30 C104 34, 108 62, 92 70 C108 82, 104 114, 86 122 C74 128, 70 138, 82 140 C92 142, 94 130, 86 128"
            fill="#FDBA74"
            stroke="#EA580C"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Stripes on tummy */}
          <path d="M74 78 H92 M72 90 H94 M74 102 H90" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
          {/* Eye */}
          <circle cx="88" cy="48" r="5" fill="#0F172A" />
          <circle cx="89.5" cy="46.5" r="1.8" fill="#FFFFFF" />
          {/* Cute tiny bubble */}
          <circle cx="130" cy="36" r="5" fill="#FFFFFF" opacity="0.85" />
          <circle cx="122" cy="24" r="3" fill="#FFFFFF" opacity="0.7" />
        </svg>
      );

    case 'fox':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Fox">
          <circle cx="80" cy="80" r="72" fill="#FFEDD5" />
          {/* Ears */}
          <path d="M38 78 L34 26 L70 54 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M44 68 L42 38 L62 56 Z" fill="#FFF7ED" />
          <path d="M122 78 L126 26 L90 54 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M116 68 L118 38 L98 56 Z" fill="#FFF7ED" />
          {/* Face */}
          <path d="M80 130 C54 130, 30 108, 30 82 C30 56, 52 46, 80 46 C108 46, 130 56, 130 82 C130 108, 106 130, 80 130 Z" fill="#F97316" />
          {/* Cream cheeks */}
          <path d="M30 84 C48 78, 66 86, 80 108 C94 86, 112 78, 130 84 C126 110, 104 130, 80 130 C56 130, 34 110, 30 84 Z" fill="#FFF7ED" />
          {/* Eyes */}
          <circle cx="60" cy="78" r="5" fill="#1E293B" />
          <circle cx="61.6" cy="76.4" r="1.8" fill="#FFFFFF" />
          <circle cx="100" cy="78" r="5" fill="#1E293B" />
          <circle cx="101.6" cy="76.4" r="1.8" fill="#FFFFFF" />
          {/* Nose & smile */}
          <ellipse cx="80" cy="108" rx="8" ry="5.5" fill="#1E293B" />
          <path d="M72 117 Q80 123 88 117" stroke="#7C2D12" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'deer':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Deer">
          <circle cx="80" cy="80" r="72" fill="#FEF3C7" />
          {/* Little antlers */}
          <path d="M62 46 L52 18 M56 30 L44 26 M98 46 L108 18 M104 30 L116 26" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          {/* Ears */}
          <ellipse cx="38" cy="64" rx="18" ry="9" transform="rotate(-24 38 64)" fill="#D97706" />
          <ellipse cx="40" cy="64" rx="11" ry="5" transform="rotate(-24 40 64)" fill="#FEF3C7" />
          <ellipse cx="122" cy="64" rx="18" ry="9" transform="rotate(24 122 64)" fill="#D97706" />
          <ellipse cx="120" cy="64" rx="11" ry="5" transform="rotate(24 120 64)" fill="#FEF3C7" />
          {/* Head */}
          <ellipse cx="80" cy="84" rx="34" ry="38" fill="#D97706" />
          {/* Cute white fawn spots */}
          <circle cx="64" cy="58" r="4" fill="#FEF3C7" opacity="0.85" />
          <circle cx="96" cy="58" r="4" fill="#FEF3C7" opacity="0.85" />
          <circle cx="80" cy="52" r="3.5" fill="#FEF3C7" opacity="0.85" />
          {/* Muzzle */}
          <ellipse cx="80" cy="106" rx="19" ry="15" fill="#FEF3C7" />
          {/* Eyes */}
          <circle cx="64" cy="78" r="5" fill="#1E293B" />
          <circle cx="65.6" cy="76.4" r="1.8" fill="#FFFFFF" />
          <circle cx="96" cy="78" r="5" fill="#1E293B" />
          <circle cx="97.6" cy="76.4" r="1.8" fill="#FFFFFF" />
          {/* Nose & smile */}
          <ellipse cx="80" cy="100" rx="6.5" ry="4.5" fill="#451A03" />
          <path d="M72 110 Q80 116 88 110" stroke="#78350F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'squirrel':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Squirrel">
          <circle cx="80" cy="80" r="72" fill="#FFEDD5" />
          {/* Big fluffy curled tail */}
          <path
            d="M96 122 C132 118, 144 82, 128 52 C116 32, 92 34, 92 50 C92 60, 102 64, 104 72 C108 86, 98 102, 86 106 Z"
            fill="#B45309"
            stroke="#78350F"
            strokeWidth="2.5"
          />
          {/* Ears */}
          <ellipse cx="52" cy="48" rx="11" ry="17" transform="rotate(-14 52 48)" fill="#D97706" />
          <ellipse cx="88" cy="48" rx="11" ry="17" transform="rotate(14 88 48)" fill="#D97706" />
          {/* Head */}
          <ellipse cx="70" cy="84" rx="36" ry="34" fill="#D97706" />
          {/* Cream cheeks */}
          <ellipse cx="70" cy="98" rx="26" ry="17" fill="#FEF3C7" />
          {/* Eyes */}
          <circle cx="56" cy="78" r="5" fill="#1E293B" />
          <circle cx="57.6" cy="76.4" r="1.8" fill="#FFFFFF" />
          <circle cx="84" cy="78" r="5" fill="#1E293B" />
          <circle cx="85.6" cy="76.4" r="1.8" fill="#FFFFFF" />
          {/* Nose & cute tooth */}
          <ellipse cx="70" cy="92" rx="6" ry="4.2" fill="#451A03" />
          <path d="M62 100 Q70 107 78 100" stroke="#78350F" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <rect x="66.5" y="102" width="7" height="7" rx="1.5" fill="#FFFFFF" />
        </svg>
      );

    case 'hedgehog':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Hedgehog">
          <circle cx="80" cy="80" r="72" fill="#FEF3C7" />
          {/* Cozy spiky outline */}
          <path
            d="M28 96 L20 74 L38 66 L40 46 L60 50 L78 30 L96 50 L118 46 L120 66 L140 74 L132 96 C132 122, 108 134, 80 134 C52 134, 28 122, 28 96 Z"
            fill="#78350F"
          />
          {/* Tiny ears */}
          <circle cx="48" cy="68" r="10" fill="#FDE68A" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="112" cy="68" r="10" fill="#FDE68A" stroke="#78350F" strokeWidth="2.5" />
          {/* Face */}
          <ellipse cx="80" cy="92" rx="38" ry="34" fill="#FEF3C7" />
          {/* Eyes */}
          <circle cx="64" cy="86" r="5" fill="#0F172A" />
          <circle cx="65.6" cy="84.4" r="1.8" fill="#FFFFFF" />
          <circle cx="96" cy="86" r="5" fill="#0F172A" />
          <circle cx="97.6" cy="84.4" r="1.8" fill="#FFFFFF" />
          {/* Cheeks */}
          <circle cx="52" cy="98" r="6" fill="#F9A8D4" opacity="0.6" />
          <circle cx="108" cy="98" r="6" fill="#F9A8D4" opacity="0.6" />
          {/* Button nose & smile */}
          <circle cx="80" cy="98" r="6.5" fill="#451A03" />
          <path d="M72 108 Q80 115 88 108" stroke="#78350F" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'panda':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Panda">
          <circle cx="80" cy="80" r="72" fill="#ECFDF5" />
          {/* Round black ears */}
          <circle cx="46" cy="48" r="17" fill="#1E293B" />
          <circle cx="114" cy="48" r="17" fill="#1E293B" />
          {/* Fluffy white head */}
          <ellipse cx="80" cy="84" rx="44" ry="38" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          {/* Iconic black eye patches */}
          <ellipse cx="60" cy="78" rx="14" ry="12" transform="rotate(-18 60 78)" fill="#1E293B" />
          <ellipse cx="100" cy="78" rx="14" ry="12" transform="rotate(18 100 78)" fill="#1E293B" />
          {/* Eyes */}
          <circle cx="62" cy="76" r="4.5" fill="#FFFFFF" />
          <circle cx="62" cy="76" r="2.5" fill="#0F172A" />
          <circle cx="98" cy="76" r="4.5" fill="#FFFFFF" />
          <circle cx="98" cy="76" r="2.5" fill="#0F172A" />
          {/* Rosy cheeks */}
          <circle cx="48" cy="96" r="6" fill="#FBCFE8" opacity="0.7" />
          <circle cx="112" cy="96" r="6" fill="#FBCFE8" opacity="0.7" />
          {/* Nose & smile */}
          <ellipse cx="80" cy="94" rx="7" ry="4.5" fill="#1E293B" />
          <path d="M72 104 Q80 112 88 104" stroke="#1E293B" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'polar_bear':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Polar Bear">
          <circle cx="80" cy="80" r="72" fill="#E0F2FE" />
          {/* Round snow ears */}
          <circle cx="46" cy="50" r="15" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3" />
          <circle cx="46" cy="50" r="7" fill="#E0F2FE" />
          <circle cx="114" cy="50" r="15" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3" />
          <circle cx="114" cy="50" r="7" fill="#E0F2FE" />
          {/* Big cozy white head */}
          <ellipse cx="80" cy="84" rx="44" ry="38" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3" />
          {/* Snout */}
          <ellipse cx="80" cy="96" rx="18" ry="13" fill="#F0F9FF" />
          {/* Eyes */}
          <circle cx="62" cy="74" r="5" fill="#0F172A" />
          <circle cx="63.6" cy="72.4" r="1.8" fill="#FFFFFF" />
          <circle cx="98" cy="74" r="5" fill="#0F172A" />
          <circle cx="99.6" cy="72.4" r="1.8" fill="#FFFFFF" />
          {/* Cheeks */}
          <circle cx="50" cy="88" r="5.5" fill="#FBCFE8" opacity="0.55" />
          <circle cx="110" cy="88" r="5.5" fill="#FBCFE8" opacity="0.55" />
          {/* Nose & smile */}
          <ellipse cx="80" cy="92" rx="7.5" ry="5" fill="#1E293B" />
          <path d="M72 102 Q80 108 88 102" stroke="#334155" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'raccoon':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Raccoon">
          <circle cx="80" cy="80" r="72" fill="#E2E8F0" />
          {/* Ears */}
          <path d="M40 72 L38 30 L70 54 Z" fill="#64748B" stroke="#334155" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M46 64 L44 40 L62 54 Z" fill="#F1F5F9" />
          <path d="M120 72 L122 30 L90 54 Z" fill="#64748B" stroke="#334155" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M114 64 L116 40 L98 54 Z" fill="#F1F5F9" />
          {/* Head */}
          <ellipse cx="80" cy="86" rx="44" ry="36" fill="#94A3B8" />
          {/* White lower cheeks */}
          <ellipse cx="52" cy="98" rx="18" ry="15" fill="#F8FAFC" />
          <ellipse cx="108" cy="98" rx="18" ry="15" fill="#F8FAFC" />
          {/* Iconic dark bandit eye mask */}
          <path d="M36 78 C46 60, 74 62, 80 78 C86 62, 114 60, 124 78 C118 96, 92 98, 80 86 C68 98, 42 96, 36 78 Z" fill="#1E293B" />
          {/* Eyes */}
          <circle cx="62" cy="78" r="5" fill="#FFFFFF" />
          <circle cx="62" cy="78" r="2.8" fill="#0F172A" />
          <circle cx="98" cy="78" r="5" fill="#FFFFFF" />
          <circle cx="98" cy="78" r="2.8" fill="#0F172A" />
          {/* Muzzle */}
          <ellipse cx="80" cy="100" rx="16" ry="13" fill="#FFFFFF" />
          <ellipse cx="80" cy="96" rx="6.5" ry="4.5" fill="#0F172A" />
          <path d="M72 106 Q80 112 88 106" stroke="#334155" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </svg>
      );

    default:
      return null;
  }
};
