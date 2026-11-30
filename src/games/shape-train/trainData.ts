// Data models, shapes, colors, and pattern generators for Shape & Pattern Train

export type ShapeType = 'circle' | 'square' | 'triangle' | 'rectangle' | 'star' | 'diamond' | 'heart' | 'oval';

export type ColorType = 'red' | 'blue' | 'yellow' | 'green' | 'purple' | 'orange' | 'pink' | 'cyan';

export type GameMode = 'shape_pattern' | 'color_pattern' | 'shape_match';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface ShapeDef {
  type: ShapeType;
  label: string;
}

export interface ColorDef {
  type: ColorType;
  label: string;
  hex: string;
  tailwindBg: string;
  tailwindBorder: string;
}

export const SHAPES: ShapeDef[] = [
  { type: 'circle', label: 'Circle' },
  { type: 'square', label: 'Square' },
  { type: 'triangle', label: 'Triangle' },
  { type: 'rectangle', label: 'Rectangle' },
  { type: 'star', label: 'Star' },
  { type: 'diamond', label: 'Diamond' },
  { type: 'heart', label: 'Heart' },
  { type: 'oval', label: 'Oval' }
];

export const COLORS: ColorDef[] = [
  { type: 'red', label: 'Red', hex: '#ef4444', tailwindBg: 'bg-red-500', tailwindBorder: 'border-red-600' },
  { type: 'blue', label: 'Blue', hex: '#3b82f6', tailwindBg: 'bg-blue-500', tailwindBorder: 'border-blue-600' },
  { type: 'yellow', label: 'Yellow', hex: '#eab308', tailwindBg: 'bg-yellow-400', tailwindBorder: 'border-yellow-500' },
  { type: 'green', label: 'Green', hex: '#22c55e', tailwindBg: 'bg-green-500', tailwindBorder: 'border-green-600' },
  { type: 'purple', label: 'Purple', hex: '#a855f7', tailwindBg: 'bg-purple-500', tailwindBorder: 'border-purple-600' },
  { type: 'orange', label: 'Orange', hex: '#f97316', tailwindBg: 'bg-orange-500', tailwindBorder: 'border-orange-600' },
  { type: 'pink', label: 'Pink', hex: '#ec4899', tailwindBg: 'bg-pink-400', tailwindBorder: 'border-pink-500' },
  { type: 'cyan', label: 'Cyan', hex: '#06b6d4', tailwindBg: 'bg-cyan-400', tailwindBorder: 'border-cyan-500' }
];

export interface TrainItem {
  id: string;
  shape: ShapeType;
  color: ColorType;
  isEmpty?: boolean;
}

export interface AnswerChoice {
  id: string;
  shape: ShapeType;
  color: ColorType;
  isCorrect: boolean;
}

export interface PatternRound {
  id: string;
  mode: GameMode;
  difficulty: DifficultyLevel;
  patternType: 'AB' | 'AAB' | 'ABB' | 'ABC' | 'MATCH';
  instruction: string;
  speakInstruction: string;
  carriages: TrainItem[];
  emptyIndex: number;
  correctAnswer: {
    shape: ShapeType;
    color: ColorType;
  };
  choices: AnswerChoice[];
}

export function getColorDef(color: ColorType): ColorDef {
  return COLORS.find(c => c.type === color) || COLORS[0];
}

export function getShapeDef(shape: ShapeType): ShapeDef {
  return SHAPES.find(s => s.type === shape) || SHAPES[0];
}

/**
 * Generates a progressive challenge based on mode and difficulty
 */
export function generatePatternRound(mode: GameMode, difficulty: DifficultyLevel): PatternRound {
  const roundId = `round_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

  // Determine carriage count & choices count based on difficulty
  let carriageCount = 3;
  let choicesCount = 2;

  if (difficulty === 'medium') {
    carriageCount = Math.random() > 0.5 ? 4 : 5;
    choicesCount = 3;
  } else if (difficulty === 'hard') {
    carriageCount = Math.random() > 0.5 ? 6 : 5;
    choicesCount = Math.random() > 0.5 ? 4 : 3;
  }

  // Easy uses core shapes & primary colors; Medium/Hard unlock the full playful set
  const shapePool = difficulty === 'easy' ? SHAPES.slice(0, 4) : SHAPES;
  const colorPool = difficulty === 'easy' ? COLORS.slice(0, 4) : COLORS;

  const shuffledShapes = [...shapePool].sort(() => Math.random() - 0.5);
  const shuffledColors = [...colorPool].sort(() => Math.random() - 0.5);

  let carriages: TrainItem[] = [];
  let emptyIndex = carriageCount - 1; // Default to last carriage for intuitive sequencing
  let correctAnswer: { shape: ShapeType; color: ColorType };
  let patternType: 'AB' | 'AAB' | 'ABB' | 'ABC' | 'MATCH' = 'AB';
  let instruction = '';
  let speakInstruction = '';

  if (mode === 'shape_match') {
    patternType = 'MATCH';
    const targetShape = shuffledShapes[0].type;
    const targetColor = shuffledColors[0].type;
    correctAnswer = { shape: targetShape, color: targetColor };

    instruction = `Find the matching ${shuffledColors[0].label} ${shuffledShapes[0].label}!`;
    speakInstruction = `Find the ${shuffledColors[0].label} ${shuffledShapes[0].label}!`;

    // Carriages show sample carriages and the empty target slot
    emptyIndex = Math.min(1, carriageCount - 1);
    for (let i = 0; i < carriageCount; i++) {
      if (i === emptyIndex) {
        carriages.push({
          id: `car_${i}`,
          shape: targetShape,
          color: targetColor,
          isEmpty: true
        });
      } else {
        const otherShape = shuffledShapes[(i + 1) % shuffledShapes.length].type;
        const otherColor = shuffledColors[(i + 1) % shuffledColors.length].type;
        carriages.push({
          id: `car_${i}`,
          shape: otherShape,
          color: otherColor,
          isEmpty: false
        });
      }
    }
  } else if (mode === 'color_pattern') {
    // Fixed shape, alternating colors
    const fixedShape = shuffledShapes[0].type;
    const colorA = shuffledColors[0].type;
    const colorB = shuffledColors[1].type;
    const colorC = shuffledColors[2].type;

    const patternOptions: ('AB' | 'AAB' | 'ABB' | 'ABC')[] =
      difficulty === 'easy' ? ['AB'] : difficulty === 'medium' ? ['AB', 'AAB', 'ABB'] : ['AAB', 'ABB', 'ABC'];
    patternType = patternOptions[Math.floor(Math.random() * patternOptions.length)];

    let patternSequence: ColorType[] = [];
    if (patternType === 'AB') {
      patternSequence = [colorA, colorB, colorA, colorB, colorA, colorB];
    } else if (patternType === 'AAB') {
      patternSequence = [colorA, colorA, colorB, colorA, colorA, colorB];
    } else if (patternType === 'ABB') {
      patternSequence = [colorA, colorB, colorB, colorA, colorB, colorB];
    } else {
      patternSequence = [colorA, colorB, colorC, colorA, colorB, colorC];
    }

    const colorSequenceSlice = patternSequence.slice(0, carriageCount);
    emptyIndex = carriageCount - 1;
    const targetColor = colorSequenceSlice[emptyIndex];
    correctAnswer = { shape: fixedShape, color: targetColor };

    instruction = `What color comes next in the pattern?`;
    speakInstruction = `What color comes next in the train pattern?`;

    carriages = colorSequenceSlice.map((col, idx) => ({
      id: `car_${idx}`,
      shape: fixedShape,
      color: col,
      isEmpty: idx === emptyIndex
    }));
  } else {
    // Mode: 'shape_pattern'
    const shapeA = shuffledShapes[0].type;
    const shapeB = shuffledShapes[1].type;
    const shapeC = shuffledShapes[2].type;
    const primaryColor = shuffledColors[0].type;

    const patternOptions: ('AB' | 'AAB' | 'ABB' | 'ABC')[] =
      difficulty === 'easy' ? ['AB'] : difficulty === 'medium' ? ['AB', 'AAB', 'ABB'] : ['AAB', 'ABB', 'ABC'];
    patternType = patternOptions[Math.floor(Math.random() * patternOptions.length)];

    let shapeSequence: ShapeType[] = [];
    if (patternType === 'AB') {
      shapeSequence = [shapeA, shapeB, shapeA, shapeB, shapeA, shapeB];
    } else if (patternType === 'AAB') {
      shapeSequence = [shapeA, shapeA, shapeB, shapeA, shapeA, shapeB];
    } else if (patternType === 'ABB') {
      shapeSequence = [shapeA, shapeB, shapeB, shapeA, shapeB, shapeB];
    } else {
      shapeSequence = [shapeA, shapeB, shapeC, shapeA, shapeB, shapeC];
    }

    const shapeSlice = shapeSequence.slice(0, carriageCount);
    emptyIndex = carriageCount - 1;
    const targetShape = shapeSlice[emptyIndex];
    correctAnswer = { shape: targetShape, color: primaryColor };

    instruction = `What shape comes next in the train?`;
    speakInstruction = `What shape comes next in the train?`;

    carriages = shapeSlice.map((shp, idx) => ({
      id: `car_${idx}`,
      shape: shp,
      color: primaryColor,
      isEmpty: idx === emptyIndex
    }));
  }

  // Generate Answer Choices (1 correct + distractors)
  const choices: AnswerChoice[] = [
    {
      id: `choice_correct`,
      shape: correctAnswer.shape,
      color: correctAnswer.color,
      isCorrect: true
    }
  ];

  // Pick unique distractors from the active tier pool (prioritizing elements shown in the pattern)
  const distractorCandidates: { shape: ShapeType; color: ColorType }[] = [];

  if (mode === 'color_pattern') {
    const patternColors = Array.from(new Set(carriages.map(c => c.color)));
    const orderedColors = [
      ...patternColors,
      ...shuffledColors.map(c => c.type).filter(c => !patternColors.includes(c))
    ];
    for (const c of orderedColors) {
      if (c !== correctAnswer.color) {
        distractorCandidates.push({ shape: correctAnswer.shape, color: c });
      }
    }
  } else if (mode === 'shape_pattern') {
    const patternShapes = Array.from(new Set(carriages.map(c => c.shape)));
    const orderedShapes = [
      ...patternShapes,
      ...shuffledShapes.map(s => s.type).filter(s => !patternShapes.includes(s))
    ];
    for (const s of orderedShapes) {
      if (s !== correctAnswer.shape) {
        distractorCandidates.push({ shape: s, color: correctAnswer.color });
      }
    }
  } else {
    for (const s of shuffledShapes) {
      for (const c of shuffledColors) {
        if (s.type !== correctAnswer.shape || c.type !== correctAnswer.color) {
          distractorCandidates.push({ shape: s.type, color: c.type });
        }
      }
    }
  }

  let distractorIdx = 0;
  while (choices.length < choicesCount && distractorIdx < distractorCandidates.length) {
    const candidate = distractorCandidates[distractorIdx];
    const exists = choices.some(ch => ch.shape === candidate.shape && ch.color === candidate.color);
    if (!exists) {
      choices.push({
        id: `choice_distractor_${distractorIdx}`,
        shape: candidate.shape,
        color: candidate.color,
        isCorrect: false
      });
    }
    distractorIdx++;
  }

  // Randomize choices order
  const shuffledChoices = choices.sort(() => Math.random() - 0.5);

  return {
    id: roundId,
    mode,
    difficulty,
    patternType,
    instruction,
    speakInstruction,
    carriages,
    emptyIndex,
    correctAnswer,
    choices: shuffledChoices
  };
}
