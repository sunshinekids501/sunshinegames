import React, { useId } from 'react';
import { ShapeType, ColorType, getColorDef } from './trainData';

interface TrainShapeProps {
  shape: ShapeType;
  color: ColorType;
  size?: number;
  className?: string;
  isGlowing?: boolean;
}

export const TrainShape: React.FC<TrainShapeProps> = ({
  shape,
  color,
  size = 56,
  className = '',
  isGlowing = false
}) => {
  const colorDef = getColorDef(color);
  const hex = colorDef.hex;
  const uid = useId().replace(/:/g, '');
  const gradId = `train-grad-${uid}`;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        filter: isGlowing ? `drop-shadow(0 0 8px ${hex})` : 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))'
      }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="60%" stopColor={hex} />
            <stop offset="100%" stopColor={hex} stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {shape === 'circle' && (
          <g>
            <circle cx="50" cy="50" r="42" fill={hex} stroke="white" strokeWidth="3" />
            <circle cx="50" cy="50" r="40" fill={`url(#${gradId})`} />
            <ellipse cx="40" cy="35" rx="14" ry="7" fill="white" opacity="0.45" transform="rotate(-30 40 35)" />
          </g>
        )}

        {shape === 'square' && (
          <g>
            <rect x="14" y="14" width="72" height="72" rx="14" fill={hex} stroke="white" strokeWidth="3" />
            <rect x="15" y="15" width="70" height="70" rx="13" fill={`url(#${gradId})`} />
            <rect x="22" y="22" width="22" height="10" rx="5" fill="white" opacity="0.4" />
          </g>
        )}

        {shape === 'triangle' && (
          <g>
            <polygon points="50,12 88,82 12,82" fill={hex} stroke="white" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="50,14 86,80 14,80" fill={`url(#${gradId})`} strokeLinejoin="round" />
            <ellipse cx="45" cy="42" rx="10" ry="5" fill="white" opacity="0.45" transform="rotate(-40 45 42)" />
          </g>
        )}

        {shape === 'rectangle' && (
          <g>
            <rect x="8" y="24" width="84" height="52" rx="12" fill={hex} stroke="white" strokeWidth="3" />
            <rect x="9" y="25" width="82" height="50" rx="11" fill={`url(#${gradId})`} />
            <rect x="16" y="30" width="28" height="8" rx="4" fill="white" opacity="0.4" />
          </g>
        )}

        {shape === 'star' && (
          <g>
            <path
              d="M 50 10 L 62 36 L 90 38 L 68 56 L 75 84 L 50 68 L 25 84 L 32 56 L 10 38 L 38 36 Z"
              fill={hex}
              stroke="white"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M 50 12 L 61 36 L 88 38 L 67 55 L 73 82 L 50 67 L 27 82 L 33 55 L 12 38 L 39 36 Z"
              fill={`url(#${gradId})`}
              strokeLinejoin="round"
            />
            <circle cx="44" cy="36" r="6" fill="white" opacity="0.45" />
          </g>
        )}

        {shape === 'diamond' && (
          <g>
            <polygon points="50,10 88,50 50,90 12,50" fill={hex} stroke="white" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="50,12 86,50 50,88 14,50" fill={`url(#${gradId})`} strokeLinejoin="round" />
            <ellipse cx="42" cy="38" rx="10" ry="5" fill="white" opacity="0.45" transform="rotate(-35 42 38)" />
          </g>
        )}

        {shape === 'heart' && (
          <g>
            <path
              d="M 50,80 C 26,62 10,48 10,32 A 18,18 0 0,1 50,22 A 18,18 0 0,1 90,32 C 90,48 74,62 50,80 Z"
              fill={hex}
              stroke="white"
              strokeWidth="3"
            />
            <path
              d="M 50,78 C 28,61 12,47 12,32 A 17,17 0 0,1 50,23 A 17,17 0 0,1 88,32 C 88,47 72,61 50,78 Z"
              fill={`url(#${gradId})`}
            />
            <ellipse cx="32" cy="32" rx="9" ry="5" fill="white" opacity="0.45" transform="rotate(-30 32 32)" />
          </g>
        )}

        {shape === 'oval' && (
          <g>
            <ellipse cx="50" cy="50" rx="44" ry="30" fill={hex} stroke="white" strokeWidth="3" />
            <ellipse cx="50" cy="50" rx="42" ry="28" fill={`url(#${gradId})`} />
            <ellipse cx="38" cy="40" rx="14" ry="6" fill="white" opacity="0.4" transform="rotate(-20 38 40)" />
          </g>
        )}
      </svg>
    </div>
  );
};

interface LocomotiveProps {
  isMoving: boolean;
  isBlinking: boolean;
  isHappy: boolean;
  isCelebrating: boolean;
}

export const LocomotiveEngine: React.FC<LocomotiveProps> = ({
  isMoving,
  isBlinking,
  isHappy,
  isCelebrating
}) => {
  return (
    <div className="relative shrink-0 flex flex-col items-center select-none w-28 sm:w-36 md:w-44 h-24 sm:h-32 md:h-36">
      {/* Animated Steam Puffs rising from smokestack */}
      <div className="absolute -top-7 left-8 pointer-events-none z-10 flex gap-1">
        <span className={`text-xl opacity-80 ${isMoving ? 'animate-bounce-gentle' : 'animate-float'}`}>
          💨
        </span>
        {isMoving && (
          <span className="text-sm opacity-60 animate-bounce-gentle" style={{ animationDelay: '0.2s' }}>
            💨
          </span>
        )}
      </div>

      <svg viewBox="0 0 180 150" className="w-full h-full overflow-visible">
        {/* Cowcatcher / Front Plow */}
        <polygon points="12,125 32,105 32,130 10,132" fill="#334155" stroke="#1e293b" strokeWidth="2" />
        <line x1="16" y1="126" x2="30" y2="110" stroke="#94a3b8" strokeWidth="2" />
        <line x1="22" y1="128" x2="31" y2="116" stroke="#94a3b8" strokeWidth="2" />

        {/* Golden Front Headlight */}
        <g>
          <rect x="2" y="80" width="16" height="14" rx="3" fill="#eab308" stroke="#ca8a04" strokeWidth="1.5" />
          <ellipse cx="3" cy="87" rx="3" ry="5" fill="#fef08a" />
          {/* Light beam */}
          <polygon points="0,87 -25,70 -25,104" fill="#fef08a" fillOpacity="0.25" />
        </g>

        {/* Train Cab (Back cabin) */}
        <rect x="100" y="32" width="65" height="88" rx="8" fill="#0284c7" stroke="#0369a1" strokeWidth="3" />
        {/* Cab Roof */}
        <path d="M 95 34 C 95 24, 170 24, 170 34 Z" fill="#e11d48" stroke="#be123c" strokeWidth="2.5" />

        {/* Cab Window */}
        <rect x="114" y="44" width="38" height="28" rx="6" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
        {/* Conductor / Mascot inside cab */}
        <text x="122" y="66" fontSize="20" className="select-none">🐻</text>

        {/* Main Boiler (Red / Blue) */}
        <rect x="30" y="60" width="76" height="60" rx="10" fill="#f43f5e" stroke="#e11d48" strokeWidth="3" />
        {/* Boiler Gold Ring Bands */}
        <line x1="52" y1="61" x2="52" y2="120" stroke="#facc15" strokeWidth="3" />
        <line x1="78" y1="61" x2="78" y2="120" stroke="#facc15" strokeWidth="3" />

        {/* Brass Smokestack Chimney */}
        <path d="M 40 60 L 44 26 L 60 26 L 64 60 Z" fill="#eab308" stroke="#ca8a04" strokeWidth="2.5" />
        <ellipse cx="52" cy="26" rx="12" ry="4" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />

        {/* Steam Dome */}
        <ellipse cx="85" cy="56" rx="9" ry="8" fill="#eab308" stroke="#ca8a04" strokeWidth="2" />

        {/* Locomotive Face on Boiler Front */}
        <circle cx="48" cy="92" r="16" fill="#fef3c7" stroke="#fcd34d" strokeWidth="1.5" />

        {/* Eyes (Animated blink or smile) */}
        {isBlinking ? (
          <g>
            <path d="M 40 88 Q 44 92 48 88" stroke="#1e293b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 50 88 Q 54 92 58 88" stroke="#1e293b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        ) : isHappy || isCelebrating ? (
          <g>
            {/* Happy curved eyes */}
            <path d="M 40 90 Q 44 84 48 90" stroke="#1e293b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 50 90 Q 54 84 58 90" stroke="#1e293b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            {/* Round open cute cartoon eyes */}
            <circle cx="43" cy="88" r="3.5" fill="#1e293b" />
            <circle cx="44" cy="87" r="1" fill="white" />
            <circle cx="53" cy="88" r="3.5" fill="#1e293b" />
            <circle cx="54" cy="87" r="1" fill="white" />
          </g>
        )}

        {/* Rosy Cheeks */}
        <circle cx="36" cy="94" r="3" fill="#f43f5e" opacity="0.5" />
        <circle cx="60" cy="94" r="3" fill="#f43f5e" opacity="0.5" />

        {/* Smiling Mouth */}
        {isHappy || isCelebrating ? (
          <path d="M 43 97 Q 48 104 53 97" stroke="#1e293b" strokeWidth="2" fill="#f43f5e" strokeLinecap="round" />
        ) : (
          <path d="M 44 97 Q 48 101 52 97" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" />
        )}

        {/* Wheels with connecting piston rod */}
        <g
          className={isMoving ? 'animate-spin-slow' : ''}
          style={{ transformOrigin: '132px 126px' }}
        >
          {/* Back large driver wheel */}
          <circle cx="132" cy="126" r="18" fill="#334155" stroke="#1e293b" strokeWidth="3" />
          <circle cx="132" cy="126" r="13" fill="#ef4444" />
          <circle cx="132" cy="126" r="6" fill="#f8fafc" />
          <line x1="132" y1="113" x2="132" y2="139" stroke="#fee2e2" strokeWidth="2" />
          <line x1="119" y1="126" x2="145" y2="126" stroke="#fee2e2" strokeWidth="2" />
        </g>

        {/* Middle Wheel */}
        <g
          className={isMoving ? 'animate-spin-slow' : ''}
          style={{ transformOrigin: '82px 128px' }}
        >
          <circle cx="82" cy="128" r="14" fill="#334155" stroke="#1e293b" strokeWidth="2.5" />
          <circle cx="82" cy="128" r="10" fill="#ef4444" />
          <circle cx="82" cy="128" r="4" fill="#f8fafc" />
          <line x1="82" y1="118" x2="82" y2="138" stroke="#fee2e2" strokeWidth="1.5" />
        </g>

        {/* Front Wheel */}
        <g
          className={isMoving ? 'animate-spin-slow' : ''}
          style={{ transformOrigin: '48px 128px' }}
        >
          <circle cx="48" cy="128" r="14" fill="#334155" stroke="#1e293b" strokeWidth="2.5" />
          <circle cx="48" cy="128" r="10" fill="#ef4444" />
          <circle cx="48" cy="128" r="4" fill="#f8fafc" />
          <line x1="48" y1="118" x2="48" y2="138" stroke="#fee2e2" strokeWidth="1.5" />
        </g>

        {/* Connecting Piston Rod */}
        <rect
          x="48"
          y="126"
          width="82"
          height="4"
          rx="2"
          fill="#cbd5e1"
          stroke="#475569"
          strokeWidth="1"
          className={isMoving ? 'animate-bounce-gentle' : ''}
        />
      </svg>
    </div>
  );
};

interface CarriageProps {
  index: number;
  item: {
    shape: ShapeType;
    color: ColorType;
    isEmpty?: boolean;
  };
  isTargetActive: boolean;
  isDragOver?: boolean;
  hasSelectedChoice?: boolean;
  isShaking?: boolean;
  onClickCarriage?: () => void;
  onDropItem?: (shape: ShapeType, color: ColorType) => void;
}

export const TrainCarriage: React.FC<CarriageProps> = ({
  index,
  item,
  isTargetActive,
  isDragOver = false,
  hasSelectedChoice = false,
  isShaking = false,
  onClickCarriage,
  onDropItem
}) => {
  const handleDragOver = (e: React.DragEvent) => {
    if (item.isEmpty) {
      e.preventDefault();
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    if (item.isEmpty && onDropItem) {
      e.preventDefault();
      try {
        const dataStr = e.dataTransfer.getData('application/json');
        if (dataStr) {
          const data = JSON.parse(dataStr);
          onDropItem(data.shape, data.color);
        }
      } catch {
        // Ignore
      }
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={onClickCarriage}
      className={`relative shrink-0 flex flex-col items-center justify-end select-none w-24 sm:w-28 md:w-34 min-h-24 sm:min-h-32 md:min-h-36 transition-transform ${
        isShaking ? 'animate-bounce-gentle' : ''
      }`}
    >
      {/* Hitch Coupler on Left */}
      <div className="absolute bottom-5 -left-3 w-3.5 h-2 bg-slate-700 rounded-sm z-0" />

      {/* Cargo Area */}
      <div className="w-full flex items-center justify-center pb-1 relative z-10">
        {item.isEmpty ? (
          <div
            data-train-drop-zone="true"
            className={`w-16 h-16 sm:w-20 sm:h-20 md:w-22 md:h-22 rounded-2xl border-3 border-dashed flex flex-col items-center justify-center transition-all cursor-pointer ${
              isDragOver
                ? 'bg-emerald-100 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.65)] scale-110'
                : hasSelectedChoice
                ? 'bg-amber-200/95 border-amber-600 shadow-[0_0_18px_rgba(245,158,11,0.7)] scale-110 animate-pulse'
                : isTargetActive
                ? 'bg-amber-100/90 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)] scale-105 animate-pulse'
                : 'bg-white/80 border-amber-300 hover:border-amber-400 hover:bg-amber-50'
            }`}
          >
            <span className="text-2xl sm:text-3xl text-amber-600 font-bold animate-bounce-gentle">?</span>
            <span className="text-[9px] sm:text-[10px] font-bold text-amber-900 uppercase tracking-tighter">
              {isDragOver ? 'Drop!' : hasSelectedChoice ? 'Tap Here!' : 'Put Here'}
            </span>
          </div>
        ) : (
          <div className="transition-transform hover:scale-105 active:scale-95">
            <TrainShape shape={item.shape} color={item.color} size={56} isGlowing={true} />
          </div>
        )}
      </div>

      {/* Carriage Cart Body (Boxcar flatbed) */}
      <div className="w-full relative z-10">
        {/* Carriage Box bed */}
        <div className="h-10 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 rounded-lg border-2 border-amber-700 shadow-md relative overflow-hidden flex items-center justify-between px-2">
          {/* Wood plank stripes */}
          <div className="absolute inset-0 flex justify-between px-3 pointer-events-none opacity-20">
            <div className="w-0.5 h-full bg-black" />
            <div className="w-0.5 h-full bg-black" />
            <div className="w-0.5 h-full bg-black" />
          </div>

          <span className="text-[11px] font-heading font-bold text-amber-950 bg-amber-200/80 px-1.5 py-0.5 rounded shadow-inner">
            #{index + 1}
          </span>
          <span className="text-xs">⭐</span>
        </div>

        {/* Wheels */}
        <div className="flex justify-between px-2 -mt-1.5 relative z-10">
          <div className="w-7 h-7 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center shadow">
            <div className="w-3.5 h-3.5 rounded-full bg-slate-400 border border-slate-600" />
          </div>
          <div className="w-7 h-7 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center shadow">
            <div className="w-3.5 h-3.5 rounded-full bg-slate-400 border border-slate-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const RailroadTracks: React.FC = () => {
  return (
    <div className="w-full h-8 relative overflow-hidden select-none">
      {/* Wooden Ties / Sleepers */}
      <div className="absolute inset-0 flex justify-between items-center px-1">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="w-2.5 h-7 bg-amber-900 rounded-[1px] shadow-sm shrink-0 border-x border-amber-950"
          />
        ))}
      </div>

      {/* Silver Steel Rail Bars */}
      <div className="absolute top-2 left-0 right-0 h-1.5 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 shadow" />
      <div className="absolute top-4.5 left-0 right-0 h-1.5 bg-gradient-to-r from-slate-500 via-slate-300 to-slate-500 shadow" />
    </div>
  );
};
