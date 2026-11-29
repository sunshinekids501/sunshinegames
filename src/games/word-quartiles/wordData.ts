import { WordPuzzle, Sticker } from '../../types/game';

export const WORD_PUZZLES: WordPuzzle[] = [
  // Animals & Pets
  {
    id: 'cat',
    word: 'CAT',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🐱',
    tiles: ['CA', 'T', 'ME', 'OW', 'PA', 'W'],
    hint: 'Says meow and likes yarn!'
  },
  {
    id: 'dog',
    word: 'DOG',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🐶',
    tiles: ['DO', 'G', 'BAR', 'K', 'PA', 'W'],
    hint: 'Man\'s best friend who wags tail!'
  },
  {
    id: 'pig',
    word: 'PIG',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🐷',
    tiles: ['PI', 'G', 'O', 'INK', 'M', 'UD'],
    hint: 'Loves playing in the mud and says oink!'
  },
  {
    id: 'frog',
    word: 'FROG',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🐸',
    tiles: ['FRO', 'G', 'HOP', 'LEAP', 'RI', 'BIT'],
    hint: 'Green jumper that says ribbit!'
  },
  {
    id: 'duck',
    word: 'DUCK',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🦆',
    tiles: ['DU', 'CK', 'QU', 'ACK', 'P', 'OND'],
    hint: 'Swims in water and says quack!'
  },

  // Food & Snacks
  {
    id: 'milk',
    word: 'MILK',
    category: 'food',
    categoryLabel: 'Food & Snacks',
    emoji: '🥛',
    tiles: ['MIL', 'K', 'CO', 'W', 'CU', 'P'],
    hint: 'Yummy white drink in a cup!'
  },
  {
    id: 'apple',
    word: 'APPLE',
    category: 'food',
    categoryLabel: 'Food & Snacks',
    emoji: '🍎',
    tiles: ['AP', 'PLE', 'RED', 'FR', 'UI', 'T'],
    hint: 'Crunchy red fruit kept by the teacher!'
  },
  {
    id: 'banana',
    word: 'BANANA',
    category: 'food',
    categoryLabel: 'Food & Snacks',
    emoji: '🍌',
    tiles: ['BA', 'NA', 'NA', 'YEL', 'LO', 'W'],
    hint: 'Long yellow fruit monkeys love!'
  },
  {
    id: 'cake',
    word: 'CAKE',
    category: 'food',
    categoryLabel: 'Food & Snacks',
    emoji: '🎂',
    tiles: ['CA', 'KE', 'BIRTH', 'DAY', 'SWE', 'ET'],
    hint: 'Sweet baked treat with candles!'
  },

  // Nature & Space
  {
    id: 'sun',
    word: 'SUN',
    category: 'nature',
    categoryLabel: 'Nature & Space',
    emoji: '☀️',
    tiles: ['SU', 'N', 'WAR', 'M', 'SKY', 'BRIGHT'],
    hint: 'Bright yellow star shining in the daytime sky!'
  },
  {
    id: 'star',
    word: 'STAR',
    category: 'nature',
    categoryLabel: 'Nature & Space',
    emoji: '⭐',
    tiles: ['STA', 'R', 'NIGHT', 'GLOW', 'TW', 'INKLE'],
    hint: 'Twinkles in the night sky high above!'
  },
  {
    id: 'moon',
    word: 'MOON',
    category: 'nature',
    categoryLabel: 'Nature & Space',
    emoji: '🌙',
    tiles: ['MO', 'ON', 'NIGHT', 'SLEE', 'PY', 'GLOW'],
    hint: 'Shines bright in the night while you sleep!'
  },
  {
    id: 'tree',
    word: 'TREE',
    category: 'nature',
    categoryLabel: 'Nature & Space',
    emoji: '🌳',
    tiles: ['TR', 'EE', 'LEAF', 'GREE', 'WO', 'OD'],
    hint: 'Tall plant with green leaves and brown trunk!'
  }
];

export const REWARD_STICKERS: Sticker[] = [
  { id: 'st_cat', name: 'Happy Kitty', emoji: '🐱', bgColor: 'bg-orange-100 border-orange-300' },
  { id: 'st_dog', name: 'Playful Pup', emoji: '🐶', bgColor: 'bg-amber-100 border-amber-300' },
  { id: 'st_frog', name: 'Leaping Frog', emoji: '🐸', bgColor: 'bg-emerald-100 border-emerald-300' },
  { id: 'st_apple', name: 'Shiny Apple', emoji: '🍎', bgColor: 'bg-red-100 border-red-300' },
  { id: 'st_star', name: 'Super Star', emoji: '⭐', bgColor: 'bg-yellow-100 border-yellow-300' },
  { id: 'st_sun', name: 'Smiling Sun', emoji: '☀️', bgColor: 'bg-amber-100 border-amber-300' },
  { id: 'st_duck', name: 'Cute Duck', emoji: '🦆', bgColor: 'bg-yellow-100 border-yellow-300' },
  { id: 'st_tree', name: 'Green Tree', emoji: '🌳', bgColor: 'bg-green-100 border-green-300' }
];
