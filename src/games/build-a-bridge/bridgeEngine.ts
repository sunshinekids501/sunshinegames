import { AnimalType } from '../animal-detective/animalDetectiveEngine';

export type PieceType = 'stone' | 'plank' | 'log' | 'arch';

export type DifficultyTier = 'easy' | 'medium' | 'hard';

export type DestinationType =
  | 'carrot-patch'
  | 'lotus-lily'
  | 'berry-bush'
  | 'mushroom-home'
  | 'acorn-tree'
  | 'picnic-basket'
  | 'cozy-cottage'
  | 'starry-nest';

export const PIECE_META: Record<PieceType, { label: string; length: 1 | 2 }> = {
  stone: { label: 'Stone', length: 1 },
  plank: { label: 'Plank', length: 1 },
  log: { label: 'Log', length: 2 },
  arch: { label: 'Arch', length: 2 }
};

export interface BridgePieceInstance {
  id: string;
  type: PieceType;
  length: 1 | 2;
}

export type SlotDef =
  | { kind: 'pillar' }
  | {
      kind: 'gap';
      expectedType: PieceType;
      /** Group index distinguishing adjacent multi-slot segments of the same type */
      segmentId: string;
    };

export interface BridgeLevel {
  id: number;
  title: string;
  difficulty: DifficultyTier;
  difficultyLabel: string;
  animal: AnimalType;
  destination: DestinationType;
  destinationLabel: string;
  slots: SlotDef[];
  trayPieces: BridgePieceInstance[];
  /** Guaranteed valid solution mapping pieceId -> starting slot index */
  solution: Record<string, number>;
  /** Gentle short instruction spoken when entering the level */
  prompt: string;
}

/** Active placements: pieceId -> starting slot index on the river */
export type BridgePlacements = Record<string, number>;

export interface PlacementHint {
  pieceId: string;
  targetSlotIndex: number;
  pieceType: PieceType;
  message: string;
}

export interface SnapCandidate {
  slotIndex: number;
  valid: boolean;
  reason?: 'wrong-shape' | 'occupied' | 'out-of-bounds';
}

export const BRIDGE_LEVELS: BridgeLevel[] = [
  // EASY (Levels 1–2)
  {
    id: 1,
    title: "Bunny's First Plank",
    difficulty: 'easy',
    difficultyLabel: 'Easy',
    animal: 'bunny',
    destination: 'carrot-patch',
    destinationLabel: 'Carrots',
    prompt: 'Drag the plank into the gap to help the bunny!',
    slots: [
      { kind: 'gap', expectedType: 'plank', segmentId: 's1' },
      { kind: 'pillar' }
    ],
    trayPieces: [{ id: 'l1-plank-1', type: 'plank', length: 1 }],
    solution: { 'l1-plank-1': 0 }
  },
  {
    id: 2,
    title: "Duckling's Stepping Stones",
    difficulty: 'easy',
    difficultyLabel: 'Easy',
    animal: 'duckling',
    destination: 'lotus-lily',
    destinationLabel: 'Lily Pond',
    prompt: 'Place two stones in the river for the duckling!',
    slots: [
      { kind: 'gap', expectedType: 'stone', segmentId: 's1' },
      { kind: 'pillar' },
      { kind: 'gap', expectedType: 'stone', segmentId: 's2' }
    ],
    trayPieces: [
      { id: 'l2-stone-1', type: 'stone', length: 1 },
      { id: 'l2-stone-2', type: 'stone', length: 1 }
    ],
    solution: { 'l2-stone-1': 0, 'l2-stone-2': 2 }
  },

  // MEDIUM (Levels 3–5)
  {
    id: 3,
    title: "Hedgehog's Log Bridge",
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    animal: 'hedgehog',
    destination: 'berry-bush',
    destinationLabel: 'Berries',
    prompt: 'Use a plank and a long log to help the hedgehog!',
    slots: [
      { kind: 'gap', expectedType: 'plank', segmentId: 's1' },
      { kind: 'gap', expectedType: 'log', segmentId: 's2' },
      { kind: 'gap', expectedType: 'log', segmentId: 's2' }
    ],
    trayPieces: [
      { id: 'l3-stone-extra', type: 'stone', length: 1 },
      { id: 'l3-log-1', type: 'log', length: 2 },
      { id: 'l3-plank-1', type: 'plank', length: 1 }
    ],
    solution: { 'l3-plank-1': 0, 'l3-log-1': 1 }
  },
  {
    id: 4,
    title: "Frog's Island Hop",
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    animal: 'frog',
    destination: 'mushroom-home',
    destinationLabel: 'Home',
    prompt: 'Match the stone and planks so the frog can hop across!',
    slots: [
      { kind: 'gap', expectedType: 'stone', segmentId: 's1' },
      { kind: 'pillar' },
      { kind: 'gap', expectedType: 'plank', segmentId: 's2' },
      { kind: 'gap', expectedType: 'plank', segmentId: 's3' }
    ],
    trayPieces: [
      { id: 'l4-plank-1', type: 'plank', length: 1 },
      { id: 'l4-log-extra', type: 'log', length: 2 },
      { id: 'l4-stone-1', type: 'stone', length: 1 },
      { id: 'l4-plank-2', type: 'plank', length: 1 }
    ],
    solution: { 'l4-stone-1': 0, 'l4-plank-1': 2, 'l4-plank-2': 3 }
  },
  {
    id: 5,
    title: "Squirrel's Twin Logs",
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    animal: 'squirrel',
    destination: 'acorn-tree',
    destinationLabel: 'Acorns',
    prompt: 'Lay two sturdy logs across the river for the squirrel!',
    slots: [
      { kind: 'gap', expectedType: 'log', segmentId: 's1' },
      { kind: 'gap', expectedType: 'log', segmentId: 's1' },
      { kind: 'gap', expectedType: 'log', segmentId: 's2' },
      { kind: 'gap', expectedType: 'log', segmentId: 's2' }
    ],
    trayPieces: [
      { id: 'l5-plank-extra', type: 'plank', length: 1 },
      { id: 'l5-log-1', type: 'log', length: 2 },
      { id: 'l5-log-2', type: 'log', length: 2 }
    ],
    solution: { 'l5-log-1': 0, 'l5-log-2': 2 }
  },

  // HARD (Levels 6–8)
  {
    id: 6,
    title: "Fox's Arched River",
    difficulty: 'hard',
    difficultyLabel: 'Hard',
    animal: 'fox',
    destination: 'picnic-basket',
    destinationLabel: 'Picnic',
    prompt: 'Fit the stone, arch, and plank to help the fox!',
    slots: [
      { kind: 'gap', expectedType: 'stone', segmentId: 's1' },
      { kind: 'gap', expectedType: 'arch', segmentId: 's2' },
      { kind: 'gap', expectedType: 'arch', segmentId: 's2' },
      { kind: 'pillar' },
      { kind: 'gap', expectedType: 'plank', segmentId: 's3' }
    ],
    trayPieces: [
      { id: 'l6-log-extra', type: 'log', length: 2 },
      { id: 'l6-plank-1', type: 'plank', length: 1 },
      { id: 'l6-arch-1', type: 'arch', length: 2 },
      { id: 'l6-stone-1', type: 'stone', length: 1 }
    ],
    solution: { 'l6-stone-1': 0, 'l6-arch-1': 1, 'l6-plank-1': 4 }
  },
  {
    id: 7,
    title: "Puppy's Deep Stream",
    difficulty: 'hard',
    difficultyLabel: 'Hard',
    animal: 'puppy',
    destination: 'cozy-cottage',
    destinationLabel: 'Cottage',
    prompt: 'Build the long bridge with a log, stone, and arch!',
    slots: [
      { kind: 'gap', expectedType: 'log', segmentId: 's1' },
      { kind: 'gap', expectedType: 'log', segmentId: 's1' },
      { kind: 'gap', expectedType: 'stone', segmentId: 's2' },
      { kind: 'gap', expectedType: 'arch', segmentId: 's3' },
      { kind: 'gap', expectedType: 'arch', segmentId: 's3' }
    ],
    trayPieces: [
      { id: 'l7-plank-extra', type: 'plank', length: 1 },
      { id: 'l7-arch-1', type: 'arch', length: 2 },
      { id: 'l7-stone-1', type: 'stone', length: 1 },
      { id: 'l7-log-1', type: 'log', length: 2 }
    ],
    solution: { 'l7-log-1': 0, 'l7-stone-1': 2, 'l7-arch-1': 3 }
  },
  {
    id: 8,
    title: "Owl's Grand Garden Bridge",
    difficulty: 'hard',
    difficultyLabel: 'Hard',
    animal: 'owl',
    destination: 'starry-nest',
    destinationLabel: 'Nest',
    prompt: 'Build the grand bridge so the owl can reach home!',
    slots: [
      { kind: 'gap', expectedType: 'plank', segmentId: 's1' },
      { kind: 'gap', expectedType: 'arch', segmentId: 's2' },
      { kind: 'gap', expectedType: 'arch', segmentId: 's2' },
      { kind: 'pillar' },
      { kind: 'gap', expectedType: 'log', segmentId: 's3' },
      { kind: 'gap', expectedType: 'log', segmentId: 's3' }
    ],
    trayPieces: [
      { id: 'l8-stone-extra', type: 'stone', length: 1 },
      { id: 'l8-log-1', type: 'log', length: 2 },
      { id: 'l8-plank-1', type: 'plank', length: 1 },
      { id: 'l8-arch-1', type: 'arch', length: 2 },
      { id: 'l8-plank-extra', type: 'plank', length: 1 }
    ],
    solution: { 'l8-plank-1': 0, 'l8-arch-1': 1, 'l8-log-1': 4 }
  }
];

export function getPieceById(
  level: BridgeLevel,
  pieceId: string
): BridgePieceInstance | undefined {
  return level.trayPieces.find(p => p.id === pieceId);
}

/**
 * Returns a map from slotIndex -> pieceId for all currently occupied slots,
 * optionally ignoring one piece (e.g. the piece currently being dragged/moved).
 */
export function getOccupiedSlots(
  level: BridgeLevel,
  placements: BridgePlacements,
  ignorePieceId?: string
): Map<number, string> {
  const occupied = new Map<number, string>();
  for (const [pieceId, startSlot] of Object.entries(placements)) {
    if (pieceId === ignorePieceId) continue;
    const piece = getPieceById(level, pieceId);
    if (!piece) continue;
    for (let offset = 0; offset < piece.length; offset++) {
      occupied.set(startSlot + offset, pieceId);
    }
  }
  return occupied;
}

/**
 * Checks whether a specific piece can legally snap at `startSlot`.
 */
export function checkPlacementValidity(
  level: BridgeLevel,
  placements: BridgePlacements,
  pieceId: string,
  startSlot: number
): SnapCandidate {
  const piece = getPieceById(level, pieceId);
  if (!piece) return { slotIndex: startSlot, valid: false, reason: 'out-of-bounds' };

  if (startSlot < 0 || startSlot + piece.length > level.slots.length) {
    return { slotIndex: startSlot, valid: false, reason: 'out-of-bounds' };
  }

  const occupied = getOccupiedSlots(level, placements, pieceId);
  let segmentRef: string | null = null;

  for (let offset = 0; offset < piece.length; offset++) {
    const idx = startSlot + offset;
    const slot = level.slots[idx];
    if (occupied.has(idx)) {
      return { slotIndex: startSlot, valid: false, reason: 'occupied' };
    }
    if (slot.kind !== 'gap') {
      return { slotIndex: startSlot, valid: false, reason: 'occupied' };
    }
    if (slot.expectedType !== piece.type) {
      return { slotIndex: startSlot, valid: false, reason: 'wrong-shape' };
    }
    if (segmentRef === null) {
      segmentRef = slot.segmentId;
    } else if (slot.segmentId !== segmentRef) {
      return { slotIndex: startSlot, valid: false, reason: 'wrong-shape' };
    }
  }

  return { slotIndex: startSlot, valid: true };
}

/**
 * Finds the best forgiving snap start slot given a fractional slot coordinate
 * (e.g., where the center of a dragged piece is hovering).
 */
export function findBestSnapSlot(
  level: BridgeLevel,
  placements: BridgePlacements,
  pieceId: string,
  hoverSlotCenter: number
): SnapCandidate | null {
  const piece = getPieceById(level, pieceId);
  if (!piece) return null;

  const idealStart = hoverSlotCenter - piece.length / 2;
  const maxStart = level.slots.length - piece.length;
  if (maxStart < 0) return null;

  // Prefer the closest VALID start slot within a generous snap window (1.1 slots)
  let bestValid: { candidate: SnapCandidate; dist: number } | null = null;
  let bestAny: { candidate: SnapCandidate; dist: number } | null = null;

  for (let s = 0; s <= maxStart; s++) {
    const dist = Math.abs(s - idealStart);
    const check = checkPlacementValidity(level, placements, pieceId, s);

    if (!bestAny || dist < bestAny.dist) {
      bestAny = { candidate: check, dist };
    }
    if (check.valid && dist <= 1.15 && (!bestValid || dist < bestValid.dist)) {
      bestValid = { candidate: check, dist };
    }
  }

  if (bestValid) return bestValid.candidate;
  if (bestAny && bestAny.dist <= 1.0) return bestAny.candidate;
  return null;
}

export function placePiece(
  level: BridgeLevel,
  placements: BridgePlacements,
  pieceId: string,
  startSlot: number
): { placements: BridgePlacements; placed: boolean; reason?: SnapCandidate['reason'] } {
  const check = checkPlacementValidity(level, placements, pieceId, startSlot);
  if (!check.valid) {
    return { placements, placed: false, reason: check.reason };
  }
  return {
    placements: { ...placements, [pieceId]: startSlot },
    placed: true
  };
}

export function removePlacement(
  placements: BridgePlacements,
  pieceId: string
): BridgePlacements {
  if (!(pieceId in placements)) return placements;
  const next = { ...placements };
  delete next[pieceId];
  return next;
}

/**
 * Returns true when every gap slot in the level is covered by a valid placed piece.
 */
export function isBridgeComplete(level: BridgeLevel, placements: BridgePlacements): boolean {
  const occupied = getOccupiedSlots(level, placements);
  for (let i = 0; i < level.slots.length; i++) {
    const slot = level.slots[i];
    if (slot.kind === 'gap' && !occupied.has(i)) {
      return false;
    }
  }
  return true;
}

/**
 * Returns a gentle, accurate hint highlighting the next empty bridge segment
 * and a matching piece from the tray.
 */
export function getSmartBridgeHint(
  level: BridgeLevel,
  placements: BridgePlacements
): PlacementHint | null {
  if (isBridgeComplete(level, placements)) return null;

  const occupied = getOccupiedSlots(level, placements);

  // Find first unfilled gap slot
  for (let i = 0; i < level.slots.length; i++) {
    const slot = level.slots[i];
    if (slot.kind !== 'gap' || occupied.has(i)) continue;

    // Pick an unplaced piece matching the needed type
    const candidatePiece = level.trayPieces.find(
      p => p.type === slot.expectedType && !(p.id in placements)
    );
    if (!candidatePiece) continue;

    const meta = PIECE_META[candidatePiece.type];
    const message =
      candidatePiece.length === 2
        ? `Try putting the ${meta.label.toLowerCase()} across the glowing spots!`
        : `Try putting the ${meta.label.toLowerCase()} in the glowing spot!`;

    return {
      pieceId: candidatePiece.id,
      targetSlotIndex: i,
      pieceType: candidatePiece.type,
      message
    };
  }

  return null;
}

/**
 * Groups consecutive gap slots that share the same segmentId so the UI can draw
 * crisp 1-slot or 2-slot silhouettes right in the water.
 */
export interface SlotSegment {
  key: string;
  startIndex: number;
  length: 1 | 2;
  kind: 'pillar' | 'gap';
  expectedType?: PieceType;
}

export function getLevelSegments(level: BridgeLevel): SlotSegment[] {
  const segments: SlotSegment[] = [];
  let i = 0;
  while (i < level.slots.length) {
    const slot = level.slots[i];
    if (slot.kind === 'pillar') {
      segments.push({
        key: `pillar-${i}`,
        startIndex: i,
        length: 1,
        kind: 'pillar'
      });
      i += 1;
      continue;
    }

    const next = level.slots[i + 1];
    if (next && next.kind === 'gap' && next.segmentId === slot.segmentId) {
      segments.push({
        key: slot.segmentId,
        startIndex: i,
        length: 2,
        kind: 'gap',
        expectedType: slot.expectedType
      });
      i += 2;
    } else {
      segments.push({
        key: slot.segmentId,
        startIndex: i,
        length: 1,
        kind: 'gap',
        expectedType: slot.expectedType
      });
      i += 1;
    }
  }
  return segments;
}

/**
 * Pure verification helper checking that every level's declared solution
 * legally completes its river bridge.
 */
export function verifyBridgeLevel(level: BridgeLevel): { ok: boolean; error?: string } {
  let placements: BridgePlacements = {};
  for (const [pieceId, startSlot] of Object.entries(level.solution)) {
    const res = placePiece(level, placements, pieceId, startSlot);
    if (!res.placed) {
      return { ok: false, error: `Level ${level.id}: failed placing ${pieceId} at ${startSlot} (${res.reason})` };
    }
    placements = res.placements;
  }
  if (!isBridgeComplete(level, placements)) {
    return { ok: false, error: `Level ${level.id}: solution does not complete all gap slots` };
  }
  return { ok: true };
}
