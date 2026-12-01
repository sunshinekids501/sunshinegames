import { GameDefinition } from '../types/game';

export const GAMES: GameDefinition[] = [
  {
    id: 'letties',
    title: 'Letties',
    description: 'Combine colorful tile parts to build simple 3-5 letter words with natural phonics audio and sticker rewards!',
    age: 'Ages 4-6',
    icon: '🧩',
    color: 'bg-amber-400 hover:bg-amber-500 border-amber-600',
    badge: 'Phonics & Reading',
    isAvailable: true
  },
  {
    id: 'animal-word-hunt',
    title: 'Animal Word Hunt',
    description: 'Touch and drag across letter grids to discover hidden animal names, reveal cute illustrations, and win stickers!',
    age: 'Ages 5-7',
    icon: '🔍',
    color: 'bg-emerald-400 hover:bg-emerald-500 border-emerald-600',
    badge: 'Word Search',
    isAvailable: true
  },
  {
    id: 'hungry-monster',
    title: 'Feed the Hungry Monster',
    description: 'Tap or drag colorful fruits to feed the hungry monster while learning to count, add, and take away!',
    age: 'Ages 4-5',
    icon: '👾',
    color: 'bg-teal-400 hover:bg-teal-500 border-teal-600',
    badge: 'Counting & Math',
    isAvailable: true
  },
  {
    id: 'bubble-pop',
    title: 'Bubble Pop',
    description: 'Tap colorful floating bubbles to pop them! Enjoy delightful pops, shiny rainbow surprises, and 5 exciting stages.',
    age: 'Ages 4-5',
    icon: '🫧',
    color: 'bg-cyan-400 hover:bg-cyan-500 border-cyan-600',
    badge: 'Coordination & Fun',
    isAvailable: true
  },
  {
    id: 'animal-memory',
    title: 'Animal Friends Memory',
    description: 'Flip cards and match cute animal pairs with cheerful musical chimes.',
    age: 'Ages 4-6',
    icon: '🦁',
    color: 'bg-purple-400 hover:bg-purple-500 border-purple-600',
    badge: 'Memory & Science',
    isAvailable: true
  },
  {
    id: 'shape-train',
    title: 'Shape & Pattern Train',
    description: 'Help the cartoon train finish its journey by filling empty carriages with matching shapes, colors, and logical patterns!',
    age: 'Ages 4-6',
    icon: '🚂',
    color: 'bg-emerald-400 hover:bg-emerald-500 border-emerald-600',
    badge: 'Shapes & Patterns',
    isAvailable: true
  },
  {
    id: 'guess-my-animal',
    title: 'Guess My Animal',
    description: 'Play together on one screen! Secretly pick an animal, pass the device, and guess from 3 spoken clues.',
    age: 'Ages 4-6',
    icon: '🐾',
    color: 'bg-orange-400 hover:bg-orange-500 border-orange-600',
    badge: '2-Player Guessing',
    isAvailable: true
  },
  {
    id: 'bunny-maze',
    title: 'Bunny Maze',
    description: 'Guide a cute bunny through 8 sunny garden mazes to find the juicy carrot using arrow buttons or keys!',
    age: 'Ages 5-7',
    icon: '🐰',
    color: 'bg-emerald-400 hover:bg-emerald-500 border-emerald-600',
    badge: 'Maze & Logic',
    isAvailable: true
  },
  {
    id: 'storybook',
    title: 'Storybook',
    description: 'Listen along to an enchanting narrated picture book with colorful scenes, large reading words, and auto-turning pages!',
    age: 'Ages 4-7',
    icon: '📖',
    color: 'bg-indigo-400 hover:bg-indigo-500 border-indigo-600',
    badge: 'Read & Listen',
    isAvailable: true
  }
];

export function pickRandomAvailableGame(): GameDefinition {
  const available = GAMES.filter(g => g.isAvailable);
  return available[Math.floor(Math.random() * available.length)] || GAMES[0];
}
