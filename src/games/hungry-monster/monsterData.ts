export type FruitId =
  | 'apple'
  | 'banana'
  | 'strawberry'
  | 'orange'
  | 'grape'
  | 'watermelon';

export interface FruitItem {
  id: FruitId;
  name: string;
  plural: string;
  emoji: string;
  cardBg: string;
  borderColor: string;
  textColor: string;
  badgeBg: string;
}

export type QuestionMode =
  | 'feed'
  | 'count-select'
  | 'basket'
  | 'two-groups'
  | 'addition'
  | 'subtraction';

export interface FruitDisplayGroup {
  fruit: FruitItem;
  count: number;
}

export interface MonsterLevelConfig {
  level: number;
  title: string;
  subtitle: string;
  roundsRequired: number;
  modes: QuestionMode[];
  minCount: number;
  maxCount: number;
  availableFruits: FruitId[];
  trayFruitCount: number;
  roundPlan?: Array<number | number[]>;
}

export interface MonsterQuestion {
  id: string;
  signature: string;
  mode: QuestionMode;
  promptText: string;
  speechText: string;
  primaryFruit: FruitItem;
  secondaryFruit?: FruitItem;
  displayGroups?: FruitDisplayGroup[];
  targetCount: number;
  secondaryTargetCount?: number;
  addendA?: number;
  addendB?: number;
  startCount?: number;
  eatCount?: number;
  numberChoices?: number[];
  trayFruits: FruitItem[];
}

export const FRUITS: Record<FruitId, FruitItem> = {
  apple: {
    id: 'apple',
    name: 'apple',
    plural: 'apples',
    emoji: '🍎',
    cardBg: 'bg-red-50',
    borderColor: 'border-red-300',
    textColor: 'text-red-900',
    badgeBg: 'bg-red-100',
  },
  banana: {
    id: 'banana',
    name: 'banana',
    plural: 'bananas',
    emoji: '🍌',
    cardBg: 'bg-yellow-50',
    borderColor: 'border-yellow-300',
    textColor: 'text-yellow-900',
    badgeBg: 'bg-yellow-100',
  },
  strawberry: {
    id: 'strawberry',
    name: 'strawberry',
    plural: 'strawberries',
    emoji: '🍓',
    cardBg: 'bg-rose-50',
    borderColor: 'border-rose-300',
    textColor: 'text-rose-900',
    badgeBg: 'bg-rose-100',
  },
  orange: {
    id: 'orange',
    name: 'orange',
    plural: 'oranges',
    emoji: '🍊',
    cardBg: 'bg-orange-50',
    borderColor: 'border-orange-300',
    textColor: 'text-orange-900',
    badgeBg: 'bg-orange-100',
  },
  grape: {
    id: 'grape',
    name: 'grape',
    plural: 'grapes',
    emoji: '🍇',
    cardBg: 'bg-purple-50',
    borderColor: 'border-purple-300',
    textColor: 'text-purple-900',
    badgeBg: 'bg-purple-100',
  },
  watermelon: {
    id: 'watermelon',
    name: 'watermelon',
    plural: 'watermelons',
    emoji: '🍉',
    cardBg: 'bg-emerald-50',
    borderColor: 'border-emerald-300',
    textColor: 'text-emerald-900',
    badgeBg: 'bg-emerald-100',
  },
};

export const ALL_FRUIT_IDS: FruitId[] = [
  'apple',
  'banana',
  'strawberry',
  'orange',
  'grape',
  'watermelon',
];

export const MONSTER_LEVELS: MonsterLevelConfig[] = [
  {
    level: 1,
    title: 'Tiny Bites',
    subtitle: 'Numbers 1–3 · Apples',
    roundsRequired: 3,
    modes: ['feed'],
    minCount: 1,
    maxCount: 3,
    availableFruits: ['apple'],
    trayFruitCount: 1,
  },
  {
    level: 2,
    title: 'Apple Snack',
    subtitle: 'Numbers 1–5 · Apples',
    roundsRequired: 3,
    modes: ['feed'],
    minCount: 1,
    maxCount: 5,
    availableFruits: ['apple'],
    trayFruitCount: 1,
  },
  {
    level: 3,
    title: 'Banana Split',
    subtitle: 'Numbers 1–5 · Apples & Bananas',
    roundsRequired: 3,
    modes: ['feed'],
    minCount: 1,
    maxCount: 5,
    availableFruits: ['apple', 'banana'],
    trayFruitCount: 2,
  },
  {
    level: 4,
    title: 'Fruit Feast',
    subtitle: 'Numbers 1–10 · More Fruits',
    roundsRequired: 3,
    modes: ['feed'],
    minCount: 1,
    maxCount: 10,
    availableFruits: ALL_FRUIT_IDS,
    trayFruitCount: 3,
  },
  {
    level: 5,
    title: 'Count & Pick',
    subtitle: 'Count 2, 4, 5, 7 & mixed fruits',
    roundsRequired: 5,
    modes: ['count-select'],
    minCount: 2,
    maxCount: 10,
    availableFruits: ALL_FRUIT_IDS,
    trayFruitCount: 1,
    roundPlan: [2, 4, 5, 7, [3, 2, 5]],
  },
  {
    level: 6,
    title: 'Picnic Basket',
    subtitle: 'Fill the basket & check',
    roundsRequired: 3,
    modes: ['basket'],
    minCount: 2,
    maxCount: 8,
    availableFruits: ALL_FRUIT_IDS,
    trayFruitCount: 1,
  },
  {
    level: 7,
    title: 'Two Fruit Groups',
    subtitle: 'Count two different fruits',
    roundsRequired: 3,
    modes: ['two-groups'],
    minCount: 1,
    maxCount: 4,
    availableFruits: ALL_FRUIT_IDS,
    trayFruitCount: 2,
  },
  {
    level: 8,
    title: 'Fruit Addition',
    subtitle: 'Put two groups together',
    roundsRequired: 3,
    modes: ['addition'],
    minCount: 1,
    maxCount: 5,
    availableFruits: ALL_FRUIT_IDS,
    trayFruitCount: 1,
  },
  {
    level: 9,
    title: 'Fruit Take-Away',
    subtitle: 'Eat some & count what is left',
    roundsRequired: 3,
    modes: ['subtraction'],
    minCount: 3,
    maxCount: 6,
    availableFruits: ALL_FRUIT_IDS,
    trayFruitCount: 1,
  },
  {
    level: 10,
    title: 'Monster Master',
    subtitle: 'Mixed counting, adding & taking away',
    roundsRequired: 3,
    modes: ['feed', 'count-select', 'basket', 'two-groups', 'addition', 'subtraction'],
    minCount: 2,
    maxCount: 9,
    availableFruits: ALL_FRUIT_IDS,
    trayFruitCount: 3,
  },
];

export const CELEBRATION_PHRASES = [
  'Yum! Thank you!',
  'Delicious! Great counting!',
  'Munch munch! You did it!',
  'Hooray! My tummy is happy!',
];

export function formatFruitLabel(count: number, fruit: FruitItem): string {
  return `${count} ${count === 1 ? fruit.name : fruit.plural}`;
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffleArray<T>(items: T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5);
}

function buildNumberChoices(correctAnswer: number, maxLimit = 10): number[] {
  const choices = new Set<number>([correctAnswer]);
  const offsets = shuffleArray([-2, -1, 1, 2, 3, -3]);

  for (const offset of offsets) {
    if (choices.size >= 4) break;
    const candidate = correctAnswer + offset;
    if (candidate >= 1 && candidate <= maxLimit) {
      choices.add(candidate);
    }
  }

  let fallback = 1;
  while (choices.size < 4) {
    if (!choices.has(fallback)) {
      choices.add(fallback);
    }
    fallback++;
  }

  return Array.from(choices).sort((a, b) => a - b);
}

function buildTrayFruits(
  primary: FruitId,
  available: FruitId[],
  desiredCount: number
): FruitItem[] {
  const others = shuffleArray(available.filter(id => id !== primary));
  const selectedIds = [primary, ...others.slice(0, Math.max(0, desiredCount - 1))];
  return shuffleArray(selectedIds).map(id => FRUITS[id]);
}

export function generateMonsterQuestion(
  levelConfig: MonsterLevelConfig,
  previousSignature?: string,
  roundIndex = 0
): MonsterQuestion {
  for (let attempt = 0; attempt < 12; attempt++) {
    const mode =
      levelConfig.level === 10
        ? levelConfig.modes[(roundIndex + randomInt(0, levelConfig.modes.length - 1)) % levelConfig.modes.length]
        : pickRandom(levelConfig.modes);

    const primaryId = pickRandom(levelConfig.availableFruits);
    const primaryFruit = FRUITS[primaryId];
    const uid = `${levelConfig.level}-${mode}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    let question: MonsterQuestion;

    if (mode === 'feed') {
      const targetCount = randomInt(levelConfig.minCount, levelConfig.maxCount);
      const label = formatFruitLabel(targetCount, primaryFruit);
      question = {
        id: uid,
        signature: `feed-${primaryId}-${targetCount}`,
        mode: 'feed',
        promptText: `I'm hungry! Can you give me ${label}?`,
        speechText: `I'm hungry! Can you give me ${label}?`,
        primaryFruit,
        targetCount,
        trayFruits: buildTrayFruits(primaryId, levelConfig.availableFruits, levelConfig.trayFruitCount),
      };
    } else if (mode === 'count-select') {
      const planned = levelConfig.roundPlan?.[roundIndex];
      const shouldUseMixedGroup =
        Array.isArray(planned) ||
        (!planned && levelConfig.level === 10 && Math.random() < 0.35);

      if (shouldUseMixedGroup) {
        const groupCounts = Array.isArray(planned)
          ? planned
          : [randomInt(1, 3), randomInt(2, 3), randomInt(2, 4)];
        const pool = shuffleArray(
          levelConfig.availableFruits.length >= groupCounts.length
            ? levelConfig.availableFruits
            : ALL_FRUIT_IDS
        );
        const displayGroups: FruitDisplayGroup[] = groupCounts.map((cnt, idx) => ({
          fruit: FRUITS[pool[idx % pool.length]],
          count: cnt,
        }));
        const total = displayGroups.reduce((sum, g) => sum + g.count, 0);
        const groupLabels = displayGroups.map(g => formatFruitLabel(g.count, g.fruit));
        const listText =
          groupLabels.length === 3
            ? `${groupLabels[0]}, ${groupLabels[1]}, and ${groupLabels[2]}`
            : groupLabels.join(' and ');

        question = {
          id: uid,
          signature: `count-mixed-${displayGroups.map(g => `${g.fruit.id}${g.count}`).join('-')}`,
          mode: 'count-select',
          promptText: `${listText}! How many fruits altogether?`,
          speechText: `${listText}! Count all the fruits together! How many are there?`,
          primaryFruit: displayGroups[0].fruit,
          displayGroups,
          targetCount: total,
          numberChoices: buildNumberChoices(total, Math.max(10, total)),
          trayFruits: displayGroups.map(g => g.fruit),
        };
      } else {
        const targetCount =
          typeof planned === 'number'
            ? planned
            : randomInt(levelConfig.minCount, levelConfig.maxCount);
        question = {
          id: uid,
          signature: `count-${primaryId}-${targetCount}`,
          mode: 'count-select',
          promptText: `How many ${primaryFruit.plural} do you see?`,
          speechText: `How many ${primaryFruit.plural} do you see?`,
          primaryFruit,
          displayGroups: [{ fruit: primaryFruit, count: targetCount }],
          targetCount,
          numberChoices: buildNumberChoices(targetCount, Math.max(10, levelConfig.maxCount)),
          trayFruits: [primaryFruit],
        };
      }
    } else if (mode === 'basket') {
      const targetCount = randomInt(levelConfig.minCount, levelConfig.maxCount);
      const label = formatFruitLabel(targetCount, primaryFruit);
      question = {
        id: uid,
        signature: `basket-${primaryId}-${targetCount}`,
        mode: 'basket',
        promptText: `Put ${label} in the basket, then tap Feed Monster!`,
        speechText: `Put ${label} in the basket!`,
        primaryFruit,
        targetCount,
        trayFruits: [primaryFruit],
      };
    } else if (mode === 'two-groups') {
      const otherIds = levelConfig.availableFruits.filter(id => id !== primaryId);
      const secondaryId = pickRandom(otherIds.length > 0 ? otherIds : ALL_FRUIT_IDS.filter(id => id !== primaryId));
      const secondaryFruit = FRUITS[secondaryId];
      const countA = randomInt(1, Math.min(4, levelConfig.maxCount));
      const countB = randomInt(1, Math.min(4, levelConfig.maxCount));
      const labelA = formatFruitLabel(countA, primaryFruit);
      const labelB = formatFruitLabel(countB, secondaryFruit);

      question = {
        id: uid,
        signature: `two-${primaryId}-${countA}-${secondaryId}-${countB}`,
        mode: 'two-groups',
        promptText: `Can you give me ${labelA} and ${labelB}?`,
        speechText: `Can you give me ${labelA} and ${labelB}?`,
        primaryFruit,
        secondaryFruit,
        targetCount: countA,
        secondaryTargetCount: countB,
        trayFruits: shuffleArray([primaryFruit, secondaryFruit]),
      };
    } else if (mode === 'addition') {
      const addendA = randomInt(1, 4);
      const addendB = randomInt(1, Math.min(3, 8 - addendA));
      const total = addendA + addendB;
      const labelA = formatFruitLabel(addendA, primaryFruit);
      const moreLabel = `${addendB} more`;

      question = {
        id: uid,
        signature: `add-${primaryId}-${addendA}-${addendB}`,
        mode: 'addition',
        promptText: `${labelA} + ${moreLabel}! Count them together and feed me!`,
        speechText: `${labelA} plus ${moreLabel}! Count them together and feed me!`,
        primaryFruit,
        targetCount: total,
        addendA,
        addendB,
        trayFruits: [primaryFruit],
      };
    } else {
      // subtraction
      const startCount = randomInt(3, 6);
      const eatCount = randomInt(1, Math.min(2, startCount - 1));
      const remaining = startCount - eatCount;
      const startLabel = formatFruitLabel(startCount, primaryFruit);
      const eatLabel = formatFruitLabel(eatCount, primaryFruit);

      question = {
        id: uid,
        signature: `sub-${primaryId}-${startCount}-${eatCount}`,
        mode: 'subtraction',
        promptText: `Here are ${startLabel}. Feed me ${eatLabel}!`,
        speechText: `Here are ${startLabel}. Feed me ${eatLabel}!`,
        primaryFruit,
        targetCount: remaining,
        startCount,
        eatCount,
        numberChoices: buildNumberChoices(remaining, 6),
        trayFruits: [primaryFruit],
      };
    }

    if (question.signature !== previousSignature || attempt === 11) {
      return question;
    }
  }

  // Fallback (unreachable due to attempt === 11 return)
  return {
    id: `fallback-${Date.now()}`,
    signature: 'feed-apple-2',
    mode: 'feed',
    promptText: "I'm hungry! Can you give me 2 apples?",
    speechText: "I'm hungry! Can you give me 2 apples?",
    primaryFruit: FRUITS.apple,
    targetCount: 2,
    trayFruits: [FRUITS.apple],
  };
}
