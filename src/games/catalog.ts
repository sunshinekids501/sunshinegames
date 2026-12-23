import { GameCategory, GameDefinition } from '../types/game';

export const GAME_CATEGORIES: GameCategory[] = [
  {
    id: 'reading-stories',
    title: 'Reading & Stories',
    subtitle: 'Phonics, word search, and narrated books'
  },
  {
    id: 'math-logic',
    title: 'Math & Logic',
    subtitle: 'Counting, shapes, patterns, and mazes'
  },
  {
    id: 'play-discover',
    title: 'Play & Discover',
    subtitle: 'Motor skills, memory, and animal clues'
  }
];

export const GAMES: GameDefinition[] = [
  {
    id: 'letties',
    title: 'Letties',
    description: 'Combine colorful tile parts to build simple 3–5 letter words with natural phonics audio.',
    parentSummary: 'Breaks 3–5 letter words into phonetic chunks with spoken audio to connect letters and sounds.',
    age: 'Ages 4–6',
    icon: '🧩',
    color: 'bg-amber-400 hover:bg-amber-500 border-amber-600',
    bandClass: 'bg-gradient-to-br from-amber-200 via-amber-300 to-orange-300',
    borderClass: 'border-amber-200 hover:border-amber-400',
    accentTextClass: 'text-amber-700',
    badge: 'Phonics & Reading',
    category: 'reading-stories',
    isAvailable: true
  },
  {
    id: 'animal-word-hunt',
    title: 'Animal Word Hunt',
    description: 'Trace across letter grids to find hidden animal names and reveal cute illustrations.',
    parentSummary: 'Builds left-to-right grid scanning and animal vocabulary through gentle word searches.',
    age: 'Ages 5–7',
    icon: '🔍',
    color: 'bg-emerald-400 hover:bg-emerald-500 border-emerald-600',
    bandClass: 'bg-gradient-to-br from-emerald-200 via-emerald-300 to-teal-300',
    borderClass: 'border-emerald-200 hover:border-emerald-400',
    accentTextClass: 'text-emerald-700',
    badge: 'Word Search',
    category: 'reading-stories',
    isAvailable: true
  },
  {
    id: 'storybook',
    title: 'Storybook',
    description: 'Listen along to an enchanting narrated picture book with large reading text.',
    parentSummary: 'Supports reading fluency and listening with illustrated scenes, synced audio, and auto-turning pages.',
    age: 'Ages 4–7',
    icon: '📖',
    color: 'bg-indigo-400 hover:bg-indigo-500 border-indigo-600',
    bandClass: 'bg-gradient-to-br from-indigo-300 via-purple-300 to-amber-200',
    borderClass: 'border-indigo-200 hover:border-indigo-400',
    accentTextClass: 'text-indigo-700',
    badge: 'Read & Listen',
    category: 'reading-stories',
    thumbnailSrc: '/storybook/images/Thumbnail.jpg',
    isAvailable: true
  },
  {
    id: 'hungry-monster',
    title: 'Feed the Hungry Monster',
    description: 'Tap or drag colorful fruits to learn counting, addition, and subtraction.',
    parentSummary: 'Makes counting, adding, and takeaway subtraction concrete with interactive fruit feeding.',
    age: 'Ages 4–5',
    icon: '👾',
    color: 'bg-teal-400 hover:bg-teal-500 border-teal-600',
    bandClass: 'bg-gradient-to-br from-teal-200 via-teal-300 to-cyan-300',
    borderClass: 'border-teal-200 hover:border-teal-400',
    accentTextClass: 'text-teal-700',
    badge: 'Counting & Math',
    category: 'math-logic',
    isAvailable: true
  },
  {
    id: 'shape-train',
    title: 'Shape & Pattern Train',
    description: 'Fill empty train carriages with matching shapes, colors, and logical patterns.',
    parentSummary: 'Practices shape recognition, color matching, and pattern sequencing without time pressure.',
    age: 'Ages 4–6',
    icon: '🚂',
    color: 'bg-sky-400 hover:bg-sky-500 border-sky-600',
    bandClass: 'bg-gradient-to-br from-sky-200 via-sky-300 to-blue-300',
    borderClass: 'border-sky-200 hover:border-sky-400',
    accentTextClass: 'text-sky-700',
    badge: 'Shapes & Patterns',
    category: 'math-logic',
    isAvailable: true
  },
  {
    id: 'bunny-maze',
    title: 'Bunny Maze',
    description: 'Guide a cute bunny through 8 sunny garden mazes to reach the carrot.',
    parentSummary: 'Develops spatial planning and path-finding across 8 calm, timer-free garden mazes.',
    age: 'Ages 5–7',
    icon: '🐰',
    color: 'bg-lime-500 hover:bg-lime-600 border-lime-700',
    bandClass: 'bg-gradient-to-br from-lime-200 via-lime-300 to-emerald-300',
    borderClass: 'border-lime-200 hover:border-lime-400',
    accentTextClass: 'text-lime-800',
    badge: 'Maze & Logic',
    category: 'math-logic',
    isAvailable: true
  },
  {
    id: 'animal-detective',
    title: 'Animal Detective',
    description: 'Follow paw-print clues in a sunny 4×4 garden to find 3 hidden animal friends.',
    parentSummary: 'Introduces early logic, counting nearby clues, and gentle deduction with zero timers or penalties.',
    age: 'Ages 4–6',
    icon: '🐾',
    color: 'bg-emerald-400 hover:bg-emerald-500 border-emerald-600',
    bandClass: 'bg-gradient-to-br from-emerald-200 via-lime-200 to-amber-200',
    borderClass: 'border-emerald-200 hover:border-emerald-400',
    accentTextClass: 'text-emerald-800',
    badge: 'Logic & Clues',
    category: 'math-logic',
    isAvailable: true
  },
  {
    id: 'build-a-bridge',
    title: 'Build a Bridge',
    description: 'Drag logs, wooden planks, and stones across rivers so cute animals can cross safely.',
    parentSummary: 'Develops spatial fitting, shape matching, and problem solving across 8 calm river-crossing puzzles.',
    age: 'Ages 4–6',
    icon: '🌉',
    color: 'bg-sky-400 hover:bg-sky-500 border-sky-600',
    bandClass: 'bg-gradient-to-br from-sky-200 via-cyan-200 to-emerald-200',
    borderClass: 'border-sky-200 hover:border-sky-400',
    accentTextClass: 'text-sky-800',
    badge: 'Spatial Puzzles',
    category: 'math-logic',
    isAvailable: true
  },
  {
    id: 'bubble-pop',
    title: 'Bubble Pop',
    description: 'Tap floating rainbow bubbles across 5 playful stages with cheerful sound pops.',
    parentSummary: 'Strengthens visual tracking, tap timing, and hand-eye coordination across 5 progressive stages.',
    age: 'Ages 4–5',
    icon: '🫧',
    color: 'bg-cyan-400 hover:bg-cyan-500 border-cyan-600',
    bandClass: 'bg-gradient-to-br from-cyan-200 via-sky-200 to-indigo-200',
    borderClass: 'border-cyan-200 hover:border-cyan-400',
    accentTextClass: 'text-cyan-700',
    badge: 'Coordination & Fun',
    category: 'play-discover',
    isAvailable: true
  },
  {
    id: 'animal-memory',
    title: 'Animal Friends Memory',
    description: 'Flip cards and match cute animal pairs with cheerful musical chimes.',
    parentSummary: 'Exercises working memory and focus while sharing facts from Safari, Farm, Ocean, and Jungle habitats.',
    age: 'Ages 4–6',
    icon: '🦁',
    color: 'bg-purple-400 hover:bg-purple-500 border-purple-600',
    bandClass: 'bg-gradient-to-br from-purple-200 via-violet-300 to-fuchsia-200',
    borderClass: 'border-purple-200 hover:border-purple-400',
    accentTextClass: 'text-purple-700',
    badge: 'Memory & Science',
    category: 'play-discover',
    isAvailable: true
  },
  {
    id: 'guess-my-animal',
    title: 'Guess My Animal',
    description: 'Play together on one screen—share spoken clues and guess the secret animal.',
    parentSummary: 'Encourages parent-child turn-taking, careful listening, and deductive thinking on one device.',
    age: 'Ages 4–6',
    icon: '🐾',
    color: 'bg-orange-400 hover:bg-orange-500 border-orange-600',
    bandClass: 'bg-gradient-to-br from-orange-200 via-amber-200 to-rose-200',
    borderClass: 'border-orange-200 hover:border-orange-400',
    accentTextClass: 'text-orange-700',
    badge: '2-Player Guessing',
    category: 'play-discover',
    isAvailable: true
  },
  {
    id: 'whats-missing',
    title: "What's Missing?",
    description: 'Take turns hiding a toy or animal, pass the device, and guess what vanished!',
    parentSummary: 'Strengthens visual memory, turn-taking, and playful observation for two children on one device.',
    age: 'Ages 4–6',
    icon: '🙈',
    color: 'bg-violet-400 hover:bg-violet-500 border-violet-600',
    bandClass: 'bg-gradient-to-br from-violet-200 via-sky-200 to-amber-200',
    borderClass: 'border-violet-200 hover:border-violet-400',
    accentTextClass: 'text-violet-800',
    badge: '2-Player Memory',
    category: 'play-discover',
    isAvailable: true
  }
];

export function pickRandomAvailableGame(): GameDefinition {
  const available = GAMES.filter(g => g.isAvailable);
  return available[Math.floor(Math.random() * available.length)] || GAMES[0];
}
