import React from 'react';

interface StorySceneArtworkProps {
  sceneId: number;
  className?: string;
}

export const StorySceneArtwork: React.FC<StorySceneArtworkProps> = ({ sceneId, className = '' }) => {
  switch (sceneId) {
    case 1:
      // Scene 1: Sunrise & Pip the bluebird in Sunshine Valley
      return (
        <svg viewBox="0 0 800 480" className={`w-full h-full object-cover ${className}`} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="60%" stopColor="#FED7AA" />
              <stop offset="100%" stopColor="#BBF7D0" />
            </linearGradient>
            <linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
          </defs>
          <rect width="800" height="480" fill="url(#sky1)" />
          {/* Glowing Rising Sun */}
          <circle cx="400" cy="180" r="110" fill="#FEF08A" opacity="0.6" />
          <circle cx="400" cy="180" r="75" fill="#FBBF24" />
          {/* Sunbeams */}
          <g stroke="#FDE68A" strokeWidth="4" strokeDasharray="8 6" opacity="0.7">
            <line x1="400" y1="70" x2="400" y2="30" />
            <line x1="400" y1="290" x2="400" y2="330" />
            <line x1="290" y1="180" x2="250" y2="180" />
            <line x1="510" y1="180" x2="550" y2="180" />
            <line x1="320" y1="100" x2="290" y2="70" />
            <line x1="480" y1="100" x2="510" y2="70" />
          </g>
          {/* Fluffy Clouds */}
          <g fill="#FFFFFF" opacity="0.85">
            <path d="M120 120 q20 -30 50 -10 q30 -20 60 10 q30 5 25 35 h-135 z" />
            <path d="M580 140 q25 -25 55 -5 q25 -15 50 10 q25 5 20 30 h-125 z" />
          </g>
          {/* Rolling Hills */}
          <path d="M-50 480 Q200 290 450 380 T850 330 L850 480 Z" fill="url(#hill1)" />
          <path d="M0 480 Q280 340 560 410 T850 380 L850 480 Z" fill="#16A34A" opacity="0.8" />
          {/* Sunflowers in foreground */}
          <g transform="translate(180, 310)">
            <line x1="0" y1="0" x2="0" y2="110" stroke="#15803D" strokeWidth="8" />
            <circle cx="0" cy="0" r="32" fill="#EAB308" />
            <circle cx="0" cy="0" r="16" fill="#78350F" />
            <ellipse cx="-20" cy="50" rx="22" ry="10" fill="#22C55E" transform="rotate(-25 -20 50)" />
          </g>
          {/* Pip the Bluebird */}
          <g transform="translate(390, 240)">
            <ellipse cx="0" cy="0" rx="36" ry="26" fill="#38BDF8" />
            <circle cx="24" cy="-14" r="18" fill="#0284C7" />
            {/* Wing */}
            <path d="M-12 -6 Q10 -25 2 -2 Q-6 12 -12 -6 Z" fill="#0369A1" />
            {/* Eye */}
            <circle cx="28" cy="-16" r="4" fill="#0F172A" />
            <circle cx="30" cy="-17" r="1.5" fill="#FFFFFF" />
            {/* Beak */}
            <polygon points="40,-14 54,-10 40,-6" fill="#F97316" />
            {/* Musical notes */}
            <text x="56" y="-28" fontSize="24" fill="#6366F1">🎵</text>
            <text x="74" y="-44" fontSize="20" fill="#EC4899">🎶</text>
          </g>
        </svg>
      );

    case 2:
      // Scene 2: Barnaby the Bear collecting berries by river
      return (
        <svg viewBox="0 0 800 480" className={`w-full h-full object-cover ${className}`} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="water2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#67E8F9" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect width="800" height="480" fill="#E0F2FE" />
          {/* River bank */}
          <path d="M0 0 L800 0 L800 320 Q500 240 200 350 L0 390 Z" fill="#86EFAC" />
          {/* Sparkling River */}
          <path d="M0 370 Q300 280 800 310 L800 480 L0 480 Z" fill="url(#water2)" />
          {/* Water ripples */}
          <ellipse cx="350" cy="400" rx="60" ry="8" fill="#FFFFFF" opacity="0.4" />
          <ellipse cx="600" cy="430" rx="90" ry="10" fill="#FFFFFF" opacity="0.3" />
          {/* Blueberry Bush */}
          <g transform="translate(140, 200)">
            <ellipse cx="0" cy="0" rx="70" ry="50" fill="#15803D" />
            <circle cx="-30" cy="-10" r="10" fill="#3B82F6" />
            <circle cx="-10" cy="15" r="11" fill="#1D4ED8" />
            <circle cx="20" cy="-15" r="10" fill="#2563EB" />
            <circle cx="35" cy="10" r="9" fill="#1E40AF" />
          </g>
          {/* Barnaby Bear */}
          <g transform="translate(480, 210)">
            {/* Bear Body */}
            <ellipse cx="0" cy="50" rx="60" ry="70" fill="#78350F" />
            <ellipse cx="0" cy="60" rx="38" ry="46" fill="#B45309" />
            {/* Bear Head */}
            <circle cx="0" cy="-25" r="44" fill="#78350F" />
            {/* Ears */}
            <circle cx="-34" cy="-56" r="16" fill="#78350F" />
            <circle cx="-34" cy="-56" r="8" fill="#FCD34D" />
            <circle cx="34" cy="-56" r="16" fill="#78350F" />
            <circle cx="34" cy="-56" r="8" fill="#FCD34D" />
            {/* Muzzle */}
            <ellipse cx="0" cy="-15" rx="22" ry="16" fill="#FCD34D" />
            <ellipse cx="0" cy="-22" rx="9" ry="6" fill="#1F2937" />
            <path d="M-6 -12 Q0 -6 6 -12" stroke="#1F2937" strokeWidth="3" fill="none" />
            {/* Eyes */}
            <circle cx="-14" cy="-34" r="5" fill="#1F2937" />
            <circle cx="14" cy="-34" r="5" fill="#1F2937" />
            {/* Friendly Wave Arm */}
            <path d="M45 20 Q80 -10 65 -40" stroke="#78350F" strokeWidth="22" strokeLinecap="round" fill="none" />
            {/* Berry Basket */}
            <rect x="-80" y="60" width="46" height="40" rx="8" fill="#D97706" />
            <path d="M-80 60 Q-57 30 -34 60" stroke="#92400E" strokeWidth="4" fill="none" />
            <circle cx="-62" cy="56" r="7" fill="#3B82F6" />
            <circle cx="-50" cy="54" r="8" fill="#1D4ED8" />
          </g>
        </svg>
      );

    case 3:
      // Scene 3: The Whispering Forest Path & Butterflies
      return (
        <svg viewBox="0 0 800 480" className={`w-full h-full object-cover ${className}`} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="forestSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A7F3D0" />
              <stop offset="100%" stopColor="#F0FDF4" />
            </linearGradient>
          </defs>
          <rect width="800" height="480" fill="url(#forestSky)" />
          {/* Sunlight Rays */}
          <polygon points="100,0 220,0 380,480 200,480" fill="#FEF9C3" opacity="0.35" />
          <polygon points="550,0 660,0 790,480 620,480" fill="#FEF9C3" opacity="0.3" />
          {/* Background Pine Trees */}
          <g fill="#065F46">
            <polygon points="80,80 30,220 130,220" />
            <polygon points="80,180 20,320 140,320" />
            <polygon points="720,60 670,210 770,210" />
            <polygon points="720,170 650,330 790,330" />
          </g>
          {/* Path */}
          <path d="M340 480 Q390 320 380 220 Q370 170 410 140 L450 140 Q430 180 440 230 Q460 340 540 480 Z" fill="#FDE68A" />
          {/* Cobblestone dots */}
          <g fill="#D97706" opacity="0.4">
            <circle cx="410" cy="380" r="8" />
            <circle cx="445" cy="420" r="11" />
            <circle cx="405" cy="270" r="6" />
          </g>
          {/* Dancing Butterflies */}
          <g transform="translate(260, 180)">
            <ellipse cx="-12" cy="-8" rx="14" ry="9" fill="#F43F5E" transform="rotate(-20 -12 -8)" />
            <ellipse cx="12" cy="-8" rx="14" ry="9" fill="#F43F5E" transform="rotate(20 12 -8)" />
            <line x1="0" y1="-18" x2="0" y2="8" stroke="#881337" strokeWidth="3" />
          </g>
          <g transform="translate(560, 220)">
            <ellipse cx="-10" cy="-6" rx="12" ry="8" fill="#A855F7" transform="rotate(-15 -10 -6)" />
            <ellipse cx="10" cy="-6" rx="12" ry="8" fill="#A855F7" transform="rotate(15 10 -6)" />
            <line x1="0" y1="-14" x2="0" y2="6" stroke="#581C87" strokeWidth="2.5" />
          </g>
          <g transform="translate(430, 90)">
            <ellipse cx="-8" cy="-5" rx="10" ry="7" fill="#38BDF8" transform="rotate(-15 -8 -5)" />
            <ellipse cx="8" cy="-5" rx="10" ry="7" fill="#38BDF8" transform="rotate(15 8 -5)" />
            <line x1="0" y1="-10" x2="0" y2="5" stroke="#0369A1" strokeWidth="2" />
          </g>
        </svg>
      );

    case 4:
      // Scene 4: Hopscotch the Bunny with fresh carrots
      return (
        <svg viewBox="0 0 800 480" className={`w-full h-full object-cover ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="480" fill="#FDF2F8" />
          <path d="M-20 480 Q250 310 500 370 T820 330 L820 480 Z" fill="#BBF7D0" />
          <path d="M0 480 Q350 360 800 400 L800 480 Z" fill="#4ADE80" />
          {/* Daisies in the grass */}
          <g fill="#FFFFFF">
            <circle cx="120" cy="380" r="14" />
            <circle cx="120" cy="380" r="6" fill="#FBBF24" />
            <circle cx="680" cy="400" r="16" />
            <circle cx="680" cy="400" r="7" fill="#FBBF24" />
          </g>
          {/* Hopscotch Bunny */}
          <g transform="translate(380, 230)">
            {/* Long Ears */}
            <ellipse cx="-16" cy="-80" rx="14" ry="46" fill="#FFFFFF" stroke="#FCE7F3" strokeWidth="3" transform="rotate(-10 -16 -80)" />
            <ellipse cx="-16" cy="-78" rx="7" ry="32" fill="#F472B6" opacity="0.6" transform="rotate(-10 -16 -78)" />
            <ellipse cx="22" cy="-80" rx="14" ry="46" fill="#FFFFFF" stroke="#FCE7F3" strokeWidth="3" transform="rotate(12 22 -80)" />
            <ellipse cx="22" cy="-78" rx="7" ry="32" fill="#F472B6" opacity="0.6" transform="rotate(12 22 -78)" />
            {/* Daisy in ear */}
            <circle cx="10" cy="-42" r="10" fill="#FDE047" />
            <circle cx="10" cy="-42" r="4" fill="#CA8A04" />
            {/* Bunny Head */}
            <circle cx="0" cy="-10" r="42" fill="#FFFFFF" />
            {/* Cheeks & Eyes */}
            <circle cx="-16" cy="-12" r="5" fill="#1E293B" />
            <circle cx="-14" cy="-14" r="1.5" fill="#FFFFFF" />
            <circle cx="16" cy="-12" r="5" fill="#1E293B" />
            <circle cx="18" cy="-14" r="1.5" fill="#FFFFFF" />
            {/* Pink Nose & Whiskers */}
            <polygon points="0,-2 -6,-8 6,-8" fill="#EC4899" />
            <line x1="-8" y1="-4" x2="-35" y2="-8" stroke="#94A3B8" strokeWidth="2" />
            <line x1="-8" y1="0" x2="-35" y2="4" stroke="#94A3B8" strokeWidth="2" />
            <line x1="8" y1="-4" x2="35" y2="-8" stroke="#94A3B8" strokeWidth="2" />
            <line x1="8" y1="0" x2="35" y2="4" stroke="#94A3B8" strokeWidth="2" />
            {/* Body */}
            <ellipse cx="0" cy="55" rx="48" ry="52" fill="#FFFFFF" />
            {/* Crunchy Carrot */}
            <g transform="translate(30, 40) rotate(35)">
              <polygon points="0,0 20,-50 40,0" fill="#EA580C" />
              {/* Carrot leaves */}
              <path d="M20 -50 Q10 -70 5 -75 M20 -50 Q20 -75 25 -80 M20 -50 Q30 -70 40 -72" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      );

    case 5:
      // Scene 5: Rainbow Pebble Bridge
      return (
        <svg viewBox="0 0 800 480" className={`w-full h-full object-cover ${className}`} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="rainbowGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F43F5E" />
              <stop offset="20%" stopColor="#FB923C" />
              <stop offset="40%" stopColor="#FACC15" />
              <stop offset="60%" stopColor="#4ADE80" />
              <stop offset="80%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
          </defs>
          <rect width="800" height="480" fill="#EDE9FE" />
          {/* Crystalline Water Gorge */}
          <rect y="260" width="800" height="220" fill="#38BDF8" />
          <ellipse cx="400" cy="370" rx="360" ry="60" fill="#0284C7" opacity="0.3" />
          {/* Green riverbanks */}
          <path d="M0 240 L180 240 L180 480 L0 480 Z" fill="#22C55E" />
          <path d="M620 240 L800 240 L800 480 L620 480 Z" fill="#22C55E" />
          {/* Rainbow Arch Bridge */}
          <path d="M160 260 Q400 90 640 260" stroke="url(#rainbowGrad)" strokeWidth="36" fill="none" strokeLinecap="round" />
          <path d="M160 274 Q400 110 640 274" stroke="#FDE047" strokeWidth="8" fill="none" opacity="0.8" />
          {/* Shimmering Pebbles on the bridge */}
          <g fill="#FFFFFF" opacity="0.8">
            <circle cx="280" cy="200" r="5" />
            <circle cx="340" cy="165" r="6" />
            <circle cx="400" cy="150" r="7" />
            <circle cx="460" cy="165" r="6" />
            <circle cx="520" cy="200" r="5" />
          </g>
          {/* Water Lilies */}
          <circle cx="320" cy="380" r="24" fill="#15803D" />
          <text x="312" y="388" fontSize="18">🌸</text>
          <circle cx="500" cy="410" r="20" fill="#15803D" />
          <text x="494" y="416" fontSize="16">🌸</text>
        </svg>
      );

    case 6:
      // Scene 6: The Magic Blossom Tree
      return (
        <svg viewBox="0 0 800 480" className={`w-full h-full object-cover ${className}`} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="magicGlow" cx="50%" cy="40%" r="50%">
              <stop offset="0%" stopColor="#FDF2F8" />
              <stop offset="60%" stopColor="#FCE7F3" />
              <stop offset="100%" stopColor="#FBCFE8" />
            </radialGradient>
          </defs>
          <rect width="800" height="480" fill="url(#magicGlow)" />
          {/* Grassy clearing */}
          <ellipse cx="400" cy="440" rx="420" ry="110" fill="#86EFAC" />
          {/* Magic Tree Trunk */}
          <path d="M360 440 Q380 260 320 180 Q390 220 400 290 Q430 210 490 170 Q440 270 450 440 Z" fill="#92400E" />
          {/* Giant Blossom Canopy */}
          <g fill="#F472B6" opacity="0.95">
            <circle cx="400" cy="150" r="110" />
            <circle cx="310" cy="170" r="85" fill="#FB7185" />
            <circle cx="490" cy="160" r="90" fill="#F43F5E" />
            <circle cx="400" cy="90" r="75" fill="#FDA4AF" />
          </g>
          {/* Sparkles falling */}
          <g fill="#FEF08A">
            <circle cx="360" cy="240" r="5" />
            <circle cx="440" cy="250" r="6" />
            <circle cx="390" cy="280" r="4" />
            <circle cx="480" cy="290" r="5" />
          </g>
          {/* Cute Squirrel in Tree Hollow */}
          <ellipse cx="395" cy="330" rx="22" ry="30" fill="#78350F" />
          <circle cx="395" cy="325" r="14" fill="#B45309" />
          <circle cx="390" cy="322" r="2.5" fill="#000000" />
          <circle cx="400" cy="322" r="2.5" fill="#000000" />
          <text x="390" y="360" fontSize="18">🌰</text>
        </svg>
      );

    case 7:
      // Scene 7: The Friendship Feast Picnic
      return (
        <svg viewBox="0 0 800 480" className={`w-full h-full object-cover ${className}`} xmlns="http://www.w3.org/2000/svg">
          <rect width="800" height="480" fill="#FEF08A" />
          <rect y="160" width="800" height="320" fill="#4ADE80" />
          {/* Shady canopy above */}
          <ellipse cx="400" cy="20" rx="450" ry="140" fill="#15803D" opacity="0.3" />
          {/* Checkered Picnic Blanket */}
          <g transform="translate(180, 250)">
            <polygon points="40,20 400,20 440,180 0,180" fill="#EF4444" />
            {/* White stripes on blanket */}
            <path d="M120 20 L90 180 M200 20 L180 180 M280 20 L270 180 M360 20 L360 180" stroke="#FFFFFF" strokeWidth="16" />
            <path d="M30 60 L410 60 M20 100 L420 100 M10 140 L430 140" stroke="#FFFFFF" strokeWidth="16" />
            {/* Yummy Food on blanket */}
            {/* Honey Pot */}
            <g transform="translate(140, 70)">
              <ellipse cx="0" cy="15" rx="22" ry="26" fill="#F59E0B" />
              <rect x="-16" y="-12" width="32" height="10" rx="3" fill="#D97706" />
              <text x="-12" y="20" fontSize="12" fontWeight="bold" fill="#78350F">HONEY</text>
            </g>
            {/* Pie */}
            <ellipse cx="230" cy="90" rx="38" ry="24" fill="#D97706" />
            <ellipse cx="230" cy="85" rx="32" ry="18" fill="#FDE047" />
            <text x="220" y="92" fontSize="20">🥧</text>
            {/* Bowl of Blueberries */}
            <ellipse cx="310" cy="80" rx="26" ry="18" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="3" />
            <circle cx="304" cy="78" r="6" fill="#2563EB" />
            <circle cx="316" cy="76" r="6" fill="#1D4ED8" />
            <circle cx="310" cy="84" r="5" fill="#3B82F6" />
          </g>
          {/* Friends celebrating */}
          <text x="220" y="220" fontSize="56">🐻</text>
          <text x="370" y="220" fontSize="48">🐰</text>
          <text x="490" y="200" fontSize="42">🐦</text>
        </svg>
      );

    case 8:
    default:
      // Scene 8: Twilight Hugs & Twinkling Fireflies
      return (
        <svg viewBox="0 0 800 480" className={`w-full h-full object-cover ${className}`} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="60%" stopColor="#312E81" />
              <stop offset="100%" stopColor="#4338CA" />
            </linearGradient>
          </defs>
          <rect width="800" height="480" fill="url(#nightSky)" />
          {/* Glowing Moon */}
          <circle cx="680" cy="100" r="50" fill="#FEF08A" />
          <circle cx="700" cy="95" r="44" fill="#1E1B4B" />
          {/* Twinkling Stars */}
          <g fill="#FFFFFF">
            <circle cx="120" cy="60" r="3" />
            <circle cx="220" cy="110" r="2" />
            <circle cx="340" cy="40" r="3.5" />
            <circle cx="480" cy="90" r="2.5" />
            <circle cx="560" cy="50" r="3" />
            <circle cx="180" cy="170" r="2" />
          </g>
          {/* Dark rolling hills */}
          <path d="M-50 480 Q250 310 500 370 T850 320 L850 480 Z" fill="#064E3B" />
          <path d="M0 480 Q350 360 800 400 L800 480 Z" fill="#022C22" />
          {/* Glowing Fireflies */}
          <g>
            <circle cx="280" cy="320" r="14" fill="#FEF08A" opacity="0.3" />
            <circle cx="280" cy="320" r="5" fill="#FEF08A" />
            <circle cx="450" cy="270" r="16" fill="#A7F3D0" opacity="0.3" />
            <circle cx="450" cy="270" r="6" fill="#6EE7B7" />
            <circle cx="580" cy="330" r="12" fill="#FEF08A" opacity="0.3" />
            <circle cx="580" cy="330" r="4" fill="#FEF08A" />
            <circle cx="360" cy="360" r="14" fill="#A7F3D0" opacity="0.3" />
            <circle cx="360" cy="360" r="5" fill="#6EE7B7" />
          </g>
          {/* Friendship Silhouettes */}
          <g transform="translate(350, 310)">
            <text x="-40" y="30" fontSize="56">🐻</text>
            <text x="30" y="30" fontSize="48">🐰</text>
            <text x="90" y="10" fontSize="38">🐦</text>
          </g>
          <text x="400" y="440" textAnchor="middle" fill="#FDE047" fontSize="24" fontWeight="bold" fontFamily="Fredoka, cursive">
            The End ✨ Sweet Dreams!
          </text>
        </svg>
      );
  }
};
