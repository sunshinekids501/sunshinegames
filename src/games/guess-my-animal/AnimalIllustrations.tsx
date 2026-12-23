import React from 'react';
import { AnimalId } from './animalCluesData';
import { ExtraAnimalIllustration } from './ExtraAnimalIllustrations';

interface AnimalIllustrationProps {
  animalId: AnimalId;
  className?: string;
}

export const AnimalIllustration: React.FC<AnimalIllustrationProps> = ({
  animalId,
  className = 'w-28 h-28'
}) => {
  switch (animalId) {
    case 'giraffe':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Giraffe">
          <circle cx="80" cy="80" r="72" fill="#FEF3C7" />
          {/* Neck */}
          <path d="M68 145 L72 68 L92 68 L98 145 Z" fill="#FBBF24" />
          {/* Neck spots */}
          <circle cx="80" cy="92" r="7" fill="#B45309" />
          <circle cx="87" cy="112" r="8" fill="#B45309" />
          <circle cx="77" cy="128" r="6" fill="#B45309" />
          {/* Ears */}
          <ellipse cx="52" cy="48" rx="11" ry="6" transform="rotate(-25 52 48)" fill="#FBBF24" />
          <ellipse cx="108" cy="48" rx="11" ry="6" transform="rotate(25 108 48)" fill="#FBBF24" />
          {/* Ossicones (horns) */}
          <line x1="68" y1="36" x2="64" y2="20" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          <circle cx="64" cy="18" r="5" fill="#92400E" />
          <line x1="92" y1="36" x2="96" y2="20" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          <circle cx="96" cy="18" r="5" fill="#92400E" />
          {/* Head */}
          <ellipse cx="80" cy="54" rx="25" ry="22" fill="#FCD34D" />
          {/* Snout */}
          <ellipse cx="80" cy="64" rx="19" ry="12" fill="#FDE68A" />
          {/* Head spots */}
          <circle cx="65" cy="42" r="4" fill="#B45309" />
          <circle cx="96" cy="44" r="3.5" fill="#B45309" />
          {/* Eyes */}
          <circle cx="69" cy="49" r="4.5" fill="#1E293B" />
          <circle cx="70.5" cy="47.5" r="1.5" fill="#FFFFFF" />
          <circle cx="91" cy="49" r="4.5" fill="#1E293B" />
          <circle cx="92.5" cy="47.5" r="1.5" fill="#FFFFFF" />
          {/* Nostrils & Smile */}
          <circle cx="73" cy="61" r="2" fill="#92400E" />
          <circle cx="87" cy="61" r="2" fill="#92400E" />
          <path d="M72 68 Q80 74 88 68" stroke="#92400E" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          {/* Cheeks */}
          <circle cx="61" cy="59" r="4" fill="#FB7185" opacity="0.5" />
          <circle cx="99" cy="59" r="4" fill="#FB7185" opacity="0.5" />
        </svg>
      );

    case 'elephant':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Elephant">
          <circle cx="80" cy="80" r="72" fill="#E0F2FE" />
          {/* Big Ears */}
          <ellipse cx="36" cy="76" rx="26" ry="34" fill="#94A3B8" />
          <ellipse cx="38" cy="78" rx="17" ry="24" fill="#FBCFE8" />
          <ellipse cx="124" cy="76" rx="26" ry="34" fill="#94A3B8" />
          <ellipse cx="122" cy="78" rx="17" ry="24" fill="#FBCFE8" />
          {/* Head */}
          <circle cx="80" cy="74" r="36" fill="#CBD5E1" />
          {/* Cute hair tuft */}
          <path d="M76 38 Q80 28 84 38" stroke="#94A3B8" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="64" cy="66" r="5" fill="#1E293B" />
          <circle cx="65.8" cy="64.2" r="1.8" fill="#FFFFFF" />
          <circle cx="96" cy="66" r="5" fill="#1E293B" />
          <circle cx="97.8" cy="64.2" r="1.8" fill="#FFFFFF" />
          {/* Cheeks */}
          <circle cx="54" cy="78" r="5.5" fill="#F472B6" opacity="0.45" />
          <circle cx="106" cy="78" r="5.5" fill="#F472B6" opacity="0.45" />
          {/* Long Trunk */}
          <path d="M71 80 Q71 124 92 128 Q104 129 102 118 Q100 112 94 114 Q86 115 87 80 Z" fill="#94A3B8" />
          {/* Trunk wrinkles */}
          <path d="M74 92 Q80 94 84 92" stroke="#64748B" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M75 103 Q81 105 85 103" stroke="#64748B" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Little Tusks */}
          <path d="M62 88 Q56 98 63 102" stroke="#FFFBEB" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M98 88 Q104 98 97 102" stroke="#FFFBEB" strokeWidth="5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'penguin':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Penguin">
          <circle cx="80" cy="80" r="72" fill="#CFFAFE" />
          {/* Feet */}
          <ellipse cx="62" cy="134" rx="14" ry="7" fill="#F97316" />
          <ellipse cx="98" cy="134" rx="14" ry="7" fill="#F97316" />
          {/* Wings */}
          <ellipse cx="38" cy="92" rx="12" ry="26" transform="rotate(20 38 92)" fill="#1E293B" />
          <ellipse cx="122" cy="92" rx="12" ry="26" transform="rotate(-20 122 92)" fill="#1E293B" />
          {/* Body */}
          <ellipse cx="80" cy="86" rx="38" ry="48" fill="#1E293B" />
          {/* White Face & Belly */}
          <ellipse cx="80" cy="96" rx="27" ry="34" fill="#FFFFFF" />
          <circle cx="67" cy="58" r="14" fill="#FFFFFF" />
          <circle cx="93" cy="58" r="14" fill="#FFFFFF" />
          {/* Eyes */}
          <circle cx="67" cy="58" r="5" fill="#0F172A" />
          <circle cx="68.5" cy="56.5" r="1.8" fill="#FFFFFF" />
          <circle cx="93" cy="58" r="5" fill="#0F172A" />
          <circle cx="94.5" cy="56.5" r="1.8" fill="#FFFFFF" />
          {/* Rosy cheeks */}
          <circle cx="56" cy="68" r="5" fill="#FB7185" opacity="0.55" />
          <circle cx="104" cy="68" r="5" fill="#FB7185" opacity="0.55" />
          {/* Beak */}
          <path d="M71 66 L89 66 L80 79 Z" fill="#FB923C" stroke="#EA580C" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case 'lion':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Lion">
          <circle cx="80" cy="80" r="72" fill="#FFEDD5" />
          {/* Fluffy Mane */}
          <circle cx="80" cy="82" r="48" fill="#EA580C" />
          <circle cx="44" cy="54" r="16" fill="#EA580C" />
          <circle cx="116" cy="54" r="16" fill="#EA580C" />
          <circle cx="34" cy="82" r="15" fill="#EA580C" />
          <circle cx="126" cy="82" r="15" fill="#EA580C" />
          <circle cx="46" cy="112" r="16" fill="#EA580C" />
          <circle cx="114" cy="112" r="16" fill="#EA580C" />
          <circle cx="80" cy="36" r="16" fill="#EA580C" />
          <circle cx="80" cy="126" r="15" fill="#EA580C" />
          {/* Ears */}
          <circle cx="52" cy="52" r="10" fill="#FBBF24" />
          <circle cx="52" cy="52" r="5" fill="#B45309" />
          <circle cx="108" cy="52" r="10" fill="#FBBF24" />
          <circle cx="108" cy="52" r="5" fill="#B45309" />
          {/* Face */}
          <circle cx="80" cy="82" r="34" fill="#FCD34D" />
          {/* Eyes */}
          <circle cx="67" cy="74" r="4.8" fill="#1E293B" />
          <circle cx="68.5" cy="72.5" r="1.6" fill="#FFFFFF" />
          <circle cx="93" cy="74" r="4.8" fill="#1E293B" />
          <circle cx="94.5" cy="72.5" r="1.6" fill="#FFFFFF" />
          {/* Muzzle */}
          <ellipse cx="73" cy="92" rx="10" ry="8" fill="#FEF3C7" />
          <ellipse cx="87" cy="92" rx="10" ry="8" fill="#FEF3C7" />
          {/* Nose */}
          <path d="M73 83 L87 83 L80 91 Z" fill="#9A3412" />
          {/* Smile */}
          <path d="M72 95 Q80 101 88 95" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Whiskers */}
          <line x1="48" y1="88" x2="62" y2="90" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          <line x1="48" y1="95" x2="62" y2="94" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          <line x1="112" y1="88" x2="98" y2="90" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          <line x1="112" y1="95" x2="98" y2="94" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'frog':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Frog">
          <circle cx="80" cy="80" r="72" fill="#D1FAE5" />
          {/* Eye bumps */}
          <circle cx="56" cy="52" r="18" fill="#22C55E" />
          <circle cx="104" cy="52" r="18" fill="#22C55E" />
          {/* Head & Body */}
          <ellipse cx="80" cy="88" rx="48" ry="38" fill="#22C55E" />
          {/* Belly */}
          <ellipse cx="80" cy="102" rx="34" ry="22" fill="#BBF7D0" />
          {/* Eyes */}
          <circle cx="56" cy="52" r="12" fill="#FFFFFF" />
          <circle cx="104" cy="52" r="12" fill="#FFFFFF" />
          <circle cx="57" cy="52" r="6" fill="#0F172A" />
          <circle cx="59" cy="50" r="2" fill="#FFFFFF" />
          <circle cx="103" cy="52" r="6" fill="#0F172A" />
          <circle cx="105" cy="50" r="2" fill="#FFFFFF" />
          {/* Cheeks */}
          <circle cx="48" cy="84" r="7" fill="#FB7185" opacity="0.55" />
          <circle cx="112" cy="84" r="7" fill="#FB7185" opacity="0.55" />
          {/* Big Happy Smile */}
          <path d="M56 80 Q80 98 104 80" stroke="#14532D" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Nostrils */}
          <circle cx="74" cy="70" r="2.2" fill="#14532D" />
          <circle cx="86" cy="70" r="2.2" fill="#14532D" />
        </svg>
      );

    case 'duck':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Duck">
          <circle cx="80" cy="80" r="72" fill="#FEF9C3" />
          {/* Body */}
          <ellipse cx="80" cy="108" rx="40" ry="30" fill="#FACC15" />
          {/* Wing */}
          <ellipse cx="55" cy="108" rx="18" ry="13" transform="rotate(-12 55 108)" fill="#EAB308" />
          {/* Head */}
          <circle cx="80" cy="64" r="31" fill="#FDE047" />
          {/* Top tuft */}
          <path d="M76 34 Q82 22 86 35" stroke="#EAB308" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* Eyes */}
          <circle cx="67" cy="58" r="5" fill="#1E293B" />
          <circle cx="68.5" cy="56.5" r="1.8" fill="#FFFFFF" />
          <circle cx="93" cy="58" r="5" fill="#1E293B" />
          <circle cx="94.5" cy="56.5" r="1.8" fill="#FFFFFF" />
          {/* Cheeks */}
          <circle cx="56" cy="67" r="5" fill="#FB7185" opacity="0.5" />
          <circle cx="104" cy="67" r="5" fill="#FB7185" opacity="0.5" />
          {/* Flat Orange Beak */}
          <ellipse cx="80" cy="74" rx="18" ry="9" fill="#F97316" />
          <path d="M66 74 Q80 80 94 74" stroke="#C2410C" strokeWidth="2" fill="none" />
        </svg>
      );

    case 'monkey':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Monkey">
          <circle cx="80" cy="80" r="72" fill="#FEF3C7" />
          {/* Ears */}
          <circle cx="38" cy="76" r="16" fill="#92400E" />
          <circle cx="38" cy="76" r="10" fill="#FDE68A" />
          <circle cx="122" cy="76" r="16" fill="#92400E" />
          <circle cx="122" cy="76" r="10" fill="#FDE68A" />
          {/* Head */}
          <circle cx="80" cy="78" r="38" fill="#92400E" />
          {/* Inner Face Mask */}
          <circle cx="67" cy="70" r="16" fill="#FDE68A" />
          <circle cx="93" cy="70" r="16" fill="#FDE68A" />
          <ellipse cx="80" cy="92" rx="28" ry="20" fill="#FDE68A" />
          {/* Hair tuft */}
          <path d="M74 42 Q80 30 88 42" stroke="#78350F" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* Eyes */}
          <circle cx="68" cy="69" r="5" fill="#1E293B" />
          <circle cx="69.5" cy="67.5" r="1.7" fill="#FFFFFF" />
          <circle cx="92" cy="69" r="5" fill="#1E293B" />
          <circle cx="93.5" cy="67.5" r="1.7" fill="#FFFFFF" />
          {/* Cheeks */}
          <circle cx="56" cy="84" r="5" fill="#FB7185" opacity="0.5" />
          <circle cx="104" cy="84" r="5" fill="#FB7185" opacity="0.5" />
          {/* Nostrils & Big Smile */}
          <circle cx="75" cy="82" r="2.2" fill="#78350F" />
          <circle cx="85" cy="82" r="2.2" fill="#78350F" />
          <path d="M64 93 Q80 105 96 93" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'cow':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Cow">
          <circle cx="80" cy="80" r="72" fill="#DCFCE7" />
          {/* Ears */}
          <ellipse cx="42" cy="60" rx="16" ry="8" transform="rotate(-20 42 60)" fill="#334155" />
          <ellipse cx="118" cy="60" rx="16" ry="8" transform="rotate(20 118 60)" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          {/* Little Horns */}
          <path d="M56 44 Q50 30 62 34" fill="#FDE047" stroke="#EAB308" strokeWidth="2" />
          <path d="M104 44 Q110 30 98 34" fill="#FDE047" stroke="#EAB308" strokeWidth="2" />
          {/* Head */}
          <ellipse cx="80" cy="76" rx="37" ry="38" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          {/* Spot over eye */}
          <circle cx="62" cy="60" r="14" fill="#334155" />
          {/* Eyes */}
          <circle cx="64" cy="64" r="5" fill="#FFFFFF" />
          <circle cx="64" cy="64" r="3" fill="#0F172A" />
          <circle cx="96" cy="64" r="5" fill="#0F172A" />
          <circle cx="97.5" cy="62.5" r="1.7" fill="#FFFFFF" />
          {/* Big Pink Snout */}
          <ellipse cx="80" cy="98" rx="32" ry="20" fill="#FBCFE8" />
          <circle cx="68" cy="94" r="3.5" fill="#BE185D" />
          <circle cx="92" cy="94" r="3.5" fill="#BE185D" />
          <path d="M70 105 Q80 112 90 105" stroke="#BE185D" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'dog':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Dog">
          <circle cx="80" cy="80" r="72" fill="#FFEDD5" />
          {/* Floppy Ears */}
          <ellipse cx="42" cy="78" rx="14" ry="28" transform="rotate(14 42 78)" fill="#9A3412" />
          <ellipse cx="118" cy="78" rx="14" ry="28" transform="rotate(-14 118 78)" fill="#9A3412" />
          {/* Head */}
          <circle cx="80" cy="78" r="38" fill="#F59E0B" />
          {/* Patch */}
          <circle cx="96" cy="68" r="13" fill="#B45309" />
          {/* Snout */}
          <ellipse cx="80" cy="92" rx="22" ry="16" fill="#FEF3C7" />
          {/* Eyes */}
          <circle cx="65" cy="68" r="5" fill="#1E293B" />
          <circle cx="66.5" cy="66.5" r="1.8" fill="#FFFFFF" />
          <circle cx="95" cy="68" r="5" fill="#1E293B" />
          <circle cx="96.5" cy="66.5" r="1.8" fill="#FFFFFF" />
          {/* Nose & Happy Tongue */}
          <ellipse cx="80" cy="84" rx="8" ry="6" fill="#1E293B" />
          <path d="M74 96 Q80 104 86 96" stroke="#78350F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M75 99 Q80 112 85 99 Z" fill="#FB7185" />
        </svg>
      );

    case 'cat':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Cat">
          <circle cx="80" cy="80" r="72" fill="#FFE4E6" />
          {/* Pointy Ears */}
          <path d="M44 68 L44 30 L74 52 Z" fill="#FB923C" stroke="#EA580C" strokeWidth="2" strokeLinejoin="round" />
          <path d="M50 60 L50 38 L68 52 Z" fill="#FBCFE8" />
          <path d="M116 68 L116 30 L86 52 Z" fill="#FB923C" stroke="#EA580C" strokeWidth="2" strokeLinejoin="round" />
          <path d="M110 60 L110 38 L92 52 Z" fill="#FBCFE8" />
          {/* Head */}
          <ellipse cx="80" cy="82" rx="40" ry="35" fill="#FDBA74" />
          {/* Forehead Stripes */}
          <line x1="80" y1="49" x2="80" y2="59" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
          <line x1="70" y1="51" x2="72" y2="60" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="90" y1="51" x2="88" y2="60" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="65" cy="76" r="5" fill="#1E293B" />
          <circle cx="66.5" cy="74.5" r="1.8" fill="#FFFFFF" />
          <circle cx="95" cy="76" r="5" fill="#1E293B" />
          <circle cx="96.5" cy="74.5" r="1.8" fill="#FFFFFF" />
          {/* Cheeks */}
          <circle cx="53" cy="86" r="5" fill="#FB7185" opacity="0.5" />
          <circle cx="107" cy="86" r="5" fill="#FB7185" opacity="0.5" />
          {/* Pink Triangle Nose */}
          <path d="M75 84 L85 84 L80 90 Z" fill="#F43F5E" />
          {/* Mouth */}
          <path d="M72 93 Q76 98 80 92 Q84 98 88 93" stroke="#9A3412" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Whiskers */}
          <line x1="34" y1="82" x2="54" y2="85" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          <line x1="34" y1="92" x2="54" y2="90" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          <line x1="126" y1="82" x2="106" y2="85" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          <line x1="126" y1="92" x2="106" y2="90" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'rabbit':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Rabbit">
          <circle cx="80" cy="80" r="72" fill="#FCE7F3" />
          {/* Long Ears */}
          <ellipse cx="62" cy="44" rx="12" ry="30" transform="rotate(-10 62 44)" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <ellipse cx="62" cy="46" rx="6" ry="20" transform="rotate(-10 62 46)" fill="#F9A8D4" />
          <ellipse cx="98" cy="44" rx="12" ry="30" transform="rotate(10 98 44)" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <ellipse cx="98" cy="46" rx="6" ry="20" transform="rotate(10 98 46)" fill="#F9A8D4" />
          {/* Head */}
          <ellipse cx="80" cy="94" rx="38" ry="33" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          {/* Eyes */}
          <circle cx="65" cy="88" r="5" fill="#1E293B" />
          <circle cx="66.5" cy="86.5" r="1.8" fill="#FFFFFF" />
          <circle cx="95" cy="88" r="5" fill="#1E293B" />
          <circle cx="96.5" cy="86.5" r="1.8" fill="#FFFFFF" />
          {/* Cheeks */}
          <circle cx="53" cy="98" r="6" fill="#F472B6" opacity="0.45" />
          <circle cx="107" cy="98" r="6" fill="#F472B6" opacity="0.45" />
          {/* Nose & Teeth Smile */}
          <ellipse cx="80" cy="96" rx="5" ry="3.8" fill="#F43F5E" />
          <path d="M73 102 Q77 107 80 101 Q83 107 87 102" stroke="#64748B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'pig':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Pig">
          <circle cx="80" cy="80" r="72" fill="#FFE4E6" />
          {/* Ears */}
          <ellipse cx="48" cy="52" rx="14" ry="18" transform="rotate(-28 48 52)" fill="#F472B6" />
          <ellipse cx="112" cy="52" rx="14" ry="18" transform="rotate(28 112 52)" fill="#F472B6" />
          {/* Head */}
          <circle cx="80" cy="84" r="42" fill="#F9A8D4" />
          {/* Eyes */}
          <circle cx="62" cy="72" r="4.8" fill="#1E293B" />
          <circle cx="63.5" cy="70.5" r="1.7" fill="#FFFFFF" />
          <circle cx="98" cy="72" r="4.8" fill="#1E293B" />
          <circle cx="99.5" cy="70.5" r="1.7" fill="#FFFFFF" />
          {/* Round Snout */}
          <ellipse cx="80" cy="90" rx="18" ry="13" fill="#F472B6" />
          <circle cx="74" cy="90" r="3" fill="#9D174D" />
          <circle cx="86" cy="90" r="3" fill="#9D174D" />
          {/* Smile */}
          <path d="M68 108 Q80 115 92 108" stroke="#9D174D" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          {/* Cheeks */}
          <circle cx="52" cy="88" r="5" fill="#EC4899" opacity="0.35" />
          <circle cx="108" cy="88" r="5" fill="#EC4899" opacity="0.35" />
        </svg>
      );

    case 'owl':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Owl">
          <circle cx="80" cy="80" r="72" fill="#E0E7FF" />
          {/* Ear Tufts */}
          <path d="M46 50 L38 30 L64 42 Z" fill="#7C3AED" />
          <path d="M114 50 L122 30 L96 42 Z" fill="#7C3AED" />
          {/* Body */}
          <ellipse cx="80" cy="86" rx="40" ry="44" fill="#8B5CF6" />
          {/* Belly */}
          <ellipse cx="80" cy="106" rx="24" ry="22" fill="#DDD6FE" />
          <path d="M70 100 Q74 105 78 100 M82 100 Q86 105 90 100" stroke="#7C3AED" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Big Round Eyes */}
          <circle cx="63" cy="68" r="17" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="3" />
          <circle cx="97" cy="68" r="17" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="3" />
          <circle cx="64" cy="68" r="8" fill="#1E293B" />
          <circle cx="67" cy="65" r="2.5" fill="#FFFFFF" />
          <circle cx="96" cy="68" r="8" fill="#1E293B" />
          <circle cx="99" cy="65" r="2.5" fill="#FFFFFF" />
          {/* Beak */}
          <path d="M74 75 L86 75 L80 86 Z" fill="#F59E0B" />
          {/* Feet */}
          <path d="M62 130 L58 138 M65 130 L65 138 M68 130 L72 138" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <path d="M92 130 L88 138 M95 130 L95 138 M98 130 L102 138" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'turtle':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Turtle">
          <circle cx="80" cy="80" r="72" fill="#CCFBF1" />
          {/* Legs */}
          <ellipse cx="48" cy="118" rx="11" ry="8" fill="#4ADE80" />
          <ellipse cx="104" cy="118" rx="11" ry="8" fill="#4ADE80" />
          {/* Head sticking out right */}
          <circle cx="122" cy="88" r="18" fill="#4ADE80" />
          <circle cx="126" cy="83" r="3.8" fill="#0F172A" />
          <circle cx="127.5" cy="81.5" r="1.2" fill="#FFFFFF" />
          <path d="M122 95 Q130 98 135 93" stroke="#166534" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Hard Dome Shell */}
          <path d="M32 108 A46 46 0 0 1 114 108 Z" fill="#15803D" />
          {/* Shell Pattern */}
          <polygon points="73,68 88,78 83,96 63,96 58,78" fill="#22C55E" />
          <path d="M30 108 L116 108" stroke="#FDE047" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'bee':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Bee">
          <circle cx="80" cy="80" r="72" fill="#FEF9C3" />
          {/* Wings */}
          <ellipse cx="64" cy="52" rx="16" ry="24" transform="rotate(-20 64 52)" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2.5" />
          <ellipse cx="96" cy="52" rx="16" ry="24" transform="rotate(20 96 52)" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2.5" />
          {/* Stinger */}
          <path d="M38 92 L24 96 L38 102 Z" fill="#1E293B" />
          {/* Striped Body */}
          <ellipse cx="80" cy="94" rx="42" ry="30" fill="#FACC15" />
          <path d="M62 66 Q58 94 62 122" stroke="#1E293B" strokeWidth="10" fill="none" />
          <path d="M84 64 Q80 94 84 124" stroke="#1E293B" strokeWidth="10" fill="none" />
          {/* Cute Face on Right */}
          <circle cx="106" cy="88" r="4.5" fill="#0F172A" />
          <circle cx="107.5" cy="86.5" r="1.5" fill="#FFFFFF" />
          <circle cx="108" cy="99" r="4.5" fill="#FB7185" opacity="0.6" />
          <path d="M98 102 Q106 108 113 101" stroke="#0F172A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Antennae */}
          <path d="M106 68 Q112 52 120 54" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="120" cy="54" r="3.5" fill="#1E293B" />
        </svg>
      );

    case 'whale':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Whale">
          <circle cx="80" cy="80" r="72" fill="#DBEAFE" />
          {/* Water Spout */}
          <path d="M74 50 Q66 28 52 34" stroke="#38BDF8" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M78 50 Q86 28 100 34" stroke="#38BDF8" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="50" cy="36" r="3" fill="#38BDF8" />
          <circle cx="102" cy="36" r="3" fill="#38BDF8" />
          {/* Tail */}
          <path d="M114 96 Q138 78 134 66 Q122 72 118 88 Q134 94 136 108 Q122 108 114 96 Z" fill="#2563EB" />
          {/* Body */}
          <ellipse cx="76" cy="88" rx="44" ry="34" fill="#3B82F6" />
          {/* Belly */}
          <path d="M38 96 Q76 122 112 96 Q90 124 54 114 Z" fill="#BFDBFE" />
          {/* Eye */}
          <circle cx="56" cy="82" r="4.8" fill="#0F172A" />
          <circle cx="57.5" cy="80.5" r="1.7" fill="#FFFFFF" />
          {/* Cheek & Smile */}
          <circle cx="48" cy="92" r="5" fill="#FB7185" opacity="0.45" />
          <path d="M40 94 Q54 104 68 96" stroke="#1E3A8A" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'bear':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Bear">
          <circle cx="80" cy="80" r="72" fill="#FEF3C7" />
          {/* Round Ears */}
          <circle cx="44" cy="48" r="16" fill="#78350F" />
          <circle cx="44" cy="48" r="9" fill="#D97706" />
          <circle cx="116" cy="48" r="16" fill="#78350F" />
          <circle cx="116" cy="48" r="9" fill="#D97706" />
          {/* Head */}
          <circle cx="80" cy="82" r="42" fill="#92400E" />
          {/* Snout */}
          <ellipse cx="80" cy="94" rx="20" ry="15" fill="#FDE68A" />
          {/* Eyes */}
          <circle cx="63" cy="72" r="4.8" fill="#0F172A" />
          <circle cx="64.5" cy="70.5" r="1.7" fill="#FFFFFF" />
          <circle cx="97" cy="72" r="4.8" fill="#0F172A" />
          <circle cx="98.5" cy="70.5" r="1.7" fill="#FFFFFF" />
          {/* Cheeks */}
          <circle cx="52" cy="86" r="5.5" fill="#FB7185" opacity="0.45" />
          <circle cx="108" cy="86" r="5.5" fill="#FB7185" opacity="0.45" />
          {/* Nose & Smile */}
          <ellipse cx="80" cy="88" rx="7" ry="5" fill="#451A03" />
          <path d="M72 99 Q80 106 88 99" stroke="#451A03" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'kangaroo':
      return (
        <svg viewBox="0 0 160 160" className={className} aria-label="Kangaroo">
          <circle cx="80" cy="80" r="72" fill="#FFEDD5" />
          {/* Long Ears */}
          <ellipse cx="62" cy="42" rx="10" ry="24" transform="rotate(-14 62 42)" fill="#D97706" />
          <ellipse cx="62" cy="44" rx="5" ry="15" transform="rotate(-14 62 44)" fill="#FDE68A" />
          <ellipse cx="98" cy="42" rx="10" ry="24" transform="rotate(14 98 42)" fill="#D97706" />
          <ellipse cx="98" cy="44" rx="5" ry="15" transform="rotate(14 98 44)" fill="#FDE68A" />
          {/* Body / Pouch */}
          <ellipse cx="80" cy="118" rx="30" ry="24" fill="#D97706" />
          <path d="M62 114 Q80 132 98 114 Z" fill="#FDE68A" />
          {/* Cute Joey peeking out of pouch */}
          <circle cx="80" cy="110" r="10" fill="#F59E0B" />
          <circle cx="77" cy="108" r="1.6" fill="#0F172A" />
          <circle cx="83" cy="108" r="1.6" fill="#0F172A" />
          {/* Head */}
          <ellipse cx="80" cy="74" rx="28" ry="26" fill="#F59E0B" />
          {/* Snout */}
          <ellipse cx="80" cy="84" rx="15" ry="10" fill="#FEF3C7" />
          {/* Eyes */}
          <circle cx="69" cy="68" r="4.5" fill="#0F172A" />
          <circle cx="70.5" cy="66.5" r="1.6" fill="#FFFFFF" />
          <circle cx="91" cy="68" r="4.5" fill="#0F172A" />
          <circle cx="92.5" cy="66.5" r="1.6" fill="#FFFFFF" />
          {/* Nose & Smile */}
          <ellipse cx="80" cy="80" rx="5" ry="3.5" fill="#451A03" />
          <path d="M74 88 Q80 93 86 88" stroke="#451A03" strokeWidth="2.3" fill="none" strokeLinecap="round" />
        </svg>
      );
    default:
      return <ExtraAnimalIllustration animalId={animalId} className={className} />;
  }
};

export const MysteryPassIllustration: React.FC<{ className?: string }> = ({
  className = 'w-32 h-32'
}) => (
  <svg viewBox="0 0 160 160" className={className} aria-label="Pass the device mystery box">
    <circle cx="80" cy="80" r="72" fill="#FEF3C7" />
    {/* Sparkles */}
    <path d="M34 44 L38 52 L46 56 L38 60 L34 68 L30 60 L22 56 L30 52 Z" fill="#F59E0B" />
    <path d="M126 38 L129 44 L135 47 L129 50 L126 56 L123 50 L117 47 L123 44 Z" fill="#FB7185" />
    {/* Mystery Gift Box */}
    <rect x="44" y="64" width="72" height="58" rx="12" fill="#F97316" />
    <rect x="38" y="50" width="84" height="20" rx="8" fill="#FB923C" />
    <rect x="73" y="50" width="14" height="72" fill="#FDE047" />
    {/* Question mark badge */}
    <circle cx="80" cy="92" r="18" fill="#FFFFFF" />
    <text
      x="80"
      y="101"
      textAnchor="middle"
      fontSize="26"
      fontWeight="bold"
      fill="#EA580C"
      fontFamily="Fredoka, sans-serif"
    >
      ?
    </text>
  </svg>
);
