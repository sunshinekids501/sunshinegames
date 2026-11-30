import React from 'react';

export type MonsterExpression = 'hungry' | 'excited' | 'eating' | 'happy' | 'oops';

interface MonsterCharacterProps {
  expression: MonsterExpression;
  isDropTargetActive?: boolean;
  fedCount?: number;
  className?: string;
}

export const MonsterCharacter: React.FC<MonsterCharacterProps> = ({
  expression,
  isDropTargetActive = false,
  fedCount = 0,
  className = '',
}) => {
  const isMouthWide = expression === 'excited' || isDropTargetActive;
  const isEating = expression === 'eating';
  const isHappy = expression === 'happy';
  const isOops = expression === 'oops';

  return (
    <div
      className={`relative flex flex-col items-center justify-center select-none transition-transform duration-200 ${
        isDropTargetActive
          ? 'scale-108'
          : isEating
          ? 'scale-105'
          : isHappy
          ? 'animate-bounce-gentle'
          : ''
      } ${className}`}
    >
      {/* Floating celebration sparkles when happy */}
      {isHappy && (
        <div className="absolute -top-2 inset-x-0 flex justify-between px-4 pointer-events-none text-xl animate-bounce-gentle">
          <span>⭐</span>
          <span>💖</span>
        </div>
      )}

      {/* Drop target glow halo when dragging fruit close */}
      {isDropTargetActive && (
        <div className="absolute inset-2 rounded-full bg-emerald-300/40 blur-md animate-pulse pointer-events-none" />
      )}

      <svg
        viewBox="0 0 220 210"
        className="w-40 h-40 sm:w-48 sm:h-48 drop-shadow-md overflow-visible"
        aria-label="Friendly Hungry Monster"
      >
        {/* Cute little ears / antennae */}
        <g>
          <path
            d="M 55 48 Q 35 16 62 22 Q 74 26 75 45 Z"
            fill="#8B5CF6"
            stroke="#5B21B6"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="52" cy="24" r="9" fill="#FBBF24" stroke="#B45309" strokeWidth="3" />

          <path
            d="M 165 48 Q 185 16 158 22 Q 146 26 145 45 Z"
            fill="#8B5CF6"
            stroke="#5B21B6"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="168" cy="24" r="9" fill="#FBBF24" stroke="#B45309" strokeWidth="3" />
        </g>

        {/* Little wavy arms */}
        <path
          d={
            isHappy || isMouthWide
              ? 'M 36 122 Q 8 92 22 76 Q 32 68 42 98'
              : 'M 36 122 Q 12 135 22 152 Q 32 160 44 138'
          }
          fill="#2DD4BF"
          stroke="#0F766E"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-all duration-200"
        />
        <path
          d={
            isHappy || isMouthWide
              ? 'M 184 122 Q 212 92 198 76 Q 188 68 178 98'
              : 'M 184 122 Q 208 135 198 152 Q 188 160 176 138'
          }
          fill="#2DD4BF"
          stroke="#0F766E"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-all duration-200"
        />

        {/* Little feet */}
        <ellipse cx="78" cy="194" rx="20" ry="11" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="4" />
        <ellipse cx="142" cy="194" rx="20" ry="11" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="4" />

        {/* Main Round Fluffy Monster Body */}
        <path
          d="M 34 124 C 34 62, 66 36, 110 36 C 154 36, 186 62, 186 124 C 186 172, 156 190, 110 190 C 64 190, 34 172, 34 124 Z"
          fill="#2DD4BF"
          stroke="#0F766E"
          strokeWidth="5"
        />

        {/* Soft Tummy Patch */}
        <ellipse cx="110" cy="156" rx="46" ry="26" fill="#CCFBF1" opacity="0.9" />
        {/* Cute polka dots */}
        <circle cx="54" cy="116" r="6" fill="#14B8A6" opacity="0.55" />
        <circle cx="166" cy="116" r="6" fill="#14B8A6" opacity="0.55" />
        <circle cx="62" cy="152" r="4" fill="#14B8A6" opacity="0.5" />
        <circle cx="158" cy="152" r="4" fill="#14B8A6" opacity="0.5" />

        {/* Tummy count indicator when fruits have been eaten */}
        {fedCount > 0 && (
          <text
            x="110"
            y="165"
            textAnchor="middle"
            className="font-heading font-bold"
            fill="#0F766E"
            fontSize="24"
          >
            {fedCount}
          </text>
        )}

        {/* Rosy Cheeks */}
        <ellipse cx="58" cy="102" rx="11" ry="7" fill="#FB7185" opacity="0.6" />
        <ellipse cx="162" cy="102" rx="11" ry="7" fill="#FB7185" opacity="0.6" />

        {/* Eyes */}
        {isHappy || isEating ? (
          /* Happy closed crescent eyes */
          <g stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" fill="none">
            <path d="M 68 84 Q 78 72 88 84" />
            <path d="M 132 84 Q 142 72 152 84" />
          </g>
        ) : (
          /* Big friendly open eyes */
          <g>
            <circle cx="78" cy="80" r="17" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3.5" />
            <circle cx="142" cy="80" r="17" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3.5" />

            {/* Pupils */}
            <circle
              cx={isMouthWide ? 80 : 78}
              cy={isMouthWide ? 83 : isOops ? 78 : 81}
              r={isMouthWide ? 10 : 8.5}
              fill="#1E293B"
            />
            <circle
              cx={isMouthWide ? 140 : 142}
              cy={isMouthWide ? 83 : isOops ? 78 : 81}
              r={isMouthWide ? 10 : 8.5}
              fill="#1E293B"
            />

            {/* Eye sparkles */}
            <circle cx="74" cy="75" r="3.5" fill="#FFFFFF" />
            <circle cx="138" cy="75" r="3.5" fill="#FFFFFF" />
          </g>
        )}

        {/* Mouth by Expression */}
        {isMouthWide ? (
          /* Wide open excited mouth ready for fruit */
          <g>
            <ellipse
              cx="110"
              cy="118"
              rx="32"
              ry="24"
              fill="#881337"
              stroke="#0F766E"
              strokeWidth="4"
            />
            {/* Tongue */}
            <ellipse cx="110" cy="131" rx="18" ry="9" fill="#FB7185" />
            {/* Cute single upper tooth */}
            <path d="M 102 96 L 118 96 L 114 105 Q 110 107 106 105 Z" fill="#FFFFFF" />
          </g>
        ) : isEating ? (
          /* Chewing / chomping mouth */
          <g>
            <path
              d="M 80 114 Q 110 128 140 114 Q 110 106 80 114 Z"
              fill="#881337"
              stroke="#0F766E"
              strokeWidth="3.5"
            />
            <circle cx="148" cy="108" r="3.5" fill="#FBBF24" />
            <circle cx="72" cy="110" r="3" fill="#FBBF24" />
          </g>
        ) : isOops ? (
          /* Cute puffy-cheek "oops" mouth */
          <g>
            <ellipse
              cx="110"
              cy="116"
              rx="12"
              ry="10"
              fill="#881337"
              stroke="#0F766E"
              strokeWidth="3.5"
            />
          </g>
        ) : isHappy ? (
          /* Big happy celebrating smile */
          <g>
            <path
              d="M 74 108 Q 110 144 146 108 Z"
              fill="#881337"
              stroke="#0F766E"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path d="M 94 123 Q 110 135 126 123 Q 110 117 94 123 Z" fill="#FB7185" />
            <path d="M 102 108 L 118 108 L 115 116 L 105 116 Z" fill="#FFFFFF" />
          </g>
        ) : (
          /* Hungry eager mouth */
          <g>
            <path
              d="M 80 108 Q 110 136 140 108 Q 110 116 80 108 Z"
              fill="#881337"
              stroke="#0F766E"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <ellipse cx="110" cy="120" rx="14" ry="5" fill="#FB7185" />
            <path d="M 103 110 L 117 110 L 114 117 L 106 117 Z" fill="#FFFFFF" />
          </g>
        )}
      </svg>
    </div>
  );
};
