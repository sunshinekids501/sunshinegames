import { WordPuzzle, Sticker } from '../../types/game';

export const WORD_PUZZLES: WordPuzzle[] = [
  // Animals & Pets (10 total animals)
  {
    id: 'cat',
    word: 'CAT',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🐱',
    correctTiles: ['CA', 'T'],
    distractorPool: ['ME', 'OW', 'PA', 'W', 'DO'],
    hint: 'Says meow and likes yarn!'
  },
  {
    id: 'dog',
    word: 'DOG',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🐶',
    correctTiles: ['DO', 'G'],
    distractorPool: ['BA', 'RK', 'PA', 'W', 'CA'],
    hint: 'Man\'s best friend who wags tail!'
  },
  {
    id: 'pig',
    word: 'PIG',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🐷',
    correctTiles: ['PI', 'G'],
    distractorPool: ['OI', 'NK', 'MU', 'D', 'SN'],
    hint: 'Loves playing in the mud and says oink!'
  },
  {
    id: 'frog',
    word: 'FROG',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🐸',
    correctTiles: ['FRO', 'G'],
    distractorPool: ['HO', 'P', 'RI', 'B', 'LE'],
    hint: 'Green jumper that says ribbit!'
  },
  {
    id: 'duck',
    word: 'DUCK',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🦆',
    correctTiles: ['DU', 'CK'],
    distractorPool: ['QU', 'A', 'PO', 'ND', 'SW'],
    hint: 'Swims in water and says quack!'
  },
  {
    id: 'bear',
    word: 'BEAR',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🐻',
    correctTiles: ['BE', 'AR'],
    distractorPool: ['CL', 'AW', 'PA', 'W', 'FU'],
    hint: 'Furry forest friend who loves honey!'
  },
  {
    id: 'tiger',
    word: 'TIGER',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🐯',
    correctTiles: ['TI', 'GER'],
    distractorPool: ['STR', 'IP', 'RO', 'AR', 'PA'],
    hint: 'Big wild cat with orange and black stripes!'
  },
  {
    id: 'lion',
    word: 'LION',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🦁',
    correctTiles: ['LI', 'ON'],
    distractorPool: ['RO', 'AR', 'MA', 'NE', 'PA'],
    hint: 'King of the jungle with a big furry mane!'
  },
  {
    id: 'rabbit',
    word: 'RABBIT',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🐰',
    correctTiles: ['RAB', 'BIT'],
    distractorPool: ['HOP', 'EA', 'RS', 'CA', 'RR'],
    hint: 'Fluffy hopper with long ears who loves carrots!'
  },
  {
    id: 'monkey',
    word: 'MONKEY',
    category: 'animals',
    categoryLabel: 'Animals & Pets',
    emoji: '🐵',
    correctTiles: ['MON', 'KEY'],
    distractorPool: ['SW', 'IN', 'BA', 'NA', 'CH'],
    hint: 'Playful tree climber who loves bananas!'
  },

  // Food & Snacks
  {
    id: 'milk',
    word: 'MILK',
    category: 'food',
    categoryLabel: 'Food & Snacks',
    emoji: '🥛',
    correctTiles: ['MIL', 'K'],
    distractorPool: ['CO', 'W', 'CU', 'P', 'SO'],
    hint: 'Yummy white drink in a cup!'
  },
  {
    id: 'apple',
    word: 'APPLE',
    category: 'food',
    categoryLabel: 'Food & Snacks',
    emoji: '🍎',
    correctTiles: ['AP', 'PLE'],
    distractorPool: ['RE', 'D', 'FR', 'UI', 'T'],
    hint: 'Crunchy red fruit kept by the teacher!'
  },
  {
    id: 'banana',
    word: 'BANANA',
    category: 'food',
    categoryLabel: 'Food & Snacks',
    emoji: '🍌',
    correctTiles: ['BA', 'NA', 'NA'],
    distractorPool: ['YE', 'LL', 'OW', 'PE', 'EL'],
    hint: 'Long yellow fruit monkeys love!'
  },
  {
    id: 'cake',
    word: 'CAKE',
    category: 'food',
    categoryLabel: 'Food & Snacks',
    emoji: '🎂',
    correctTiles: ['CA', 'KE'],
    distractorPool: ['BA', 'KE', 'SW', 'EE', 'T'],
    hint: 'Sweet baked treat with candles!'
  },
  {
    id: 'pizza',
    word: 'PIZZA',
    category: 'food',
    categoryLabel: 'Food & Snacks',
    emoji: '🍕',
    correctTiles: ['PIZ', 'ZA'],
    distractorPool: ['CH', 'EE', 'CR', 'U', 'ST'],
    hint: 'Warm cheesy slice with yummy toppings!'
  },

  // Nature & Space
  {
    id: 'sun',
    word: 'SUN',
    category: 'nature',
    categoryLabel: 'Nature & Space',
    emoji: '☀️',
    correctTiles: ['SU', 'N'],
    distractorPool: ['WA', 'RM', 'SK', 'Y', 'LI'],
    hint: 'Bright yellow star shining in the daytime sky!'
  },
  {
    id: 'star',
    word: 'STAR',
    category: 'nature',
    categoryLabel: 'Nature & Space',
    emoji: '⭐',
    correctTiles: ['STA', 'R'],
    distractorPool: ['NI', 'GHT', 'GL', 'OW', 'TW'],
    hint: 'Twinkles in the night sky high above!'
  },
  {
    id: 'moon',
    word: 'MOON',
    category: 'nature',
    categoryLabel: 'Nature & Space',
    emoji: '🌙',
    correctTiles: ['MO', 'ON'],
    distractorPool: ['NI', 'GHT', 'BE', 'AM', 'SL'],
    hint: 'Shines bright in the night while you sleep!'
  },
  {
    id: 'tree',
    word: 'TREE',
    category: 'nature',
    categoryLabel: 'Nature & Space',
    emoji: '🌳',
    correctTiles: ['TR', 'EE'],
    distractorPool: ['LE', 'AF', 'WO', 'OD', 'BR'],
    hint: 'Tall plant with green leaves and brown trunk!'
  },
  {
    id: 'rain',
    word: 'RAIN',
    category: 'nature',
    categoryLabel: 'Nature & Space',
    emoji: '🌧️',
    correctTiles: ['RA', 'IN'],
    distractorPool: ['DR', 'OP', 'CL', 'OU', 'D'],
    hint: 'Cool water drops falling from the clouds!'
  }
];

export const CATEGORIES: { id: 'animals' | 'food' | 'nature'; label: string; icon: string; nextCategory: 'animals' | 'food' | 'nature' }[] = [
  { id: 'animals', label: 'Animals & Pets', icon: '🐱', nextCategory: 'food' },
  { id: 'food', label: 'Food & Snacks', icon: '🍎', nextCategory: 'nature' },
  { id: 'nature', label: 'Nature & Space', icon: '☀️', nextCategory: 'animals' }
];

export const REWARD_STICKERS: Sticker[] = [
  { id: 'st_cat', name: 'Happy Kitty', emoji: '🐱', bgColor: 'bg-orange-100 border-orange-300' },
  { id: 'st_dog', name: 'Playful Pup', emoji: '🐶', bgColor: 'bg-amber-100 border-amber-300' },
  { id: 'st_frog', name: 'Leaping Frog', emoji: '🐸', bgColor: 'bg-emerald-100 border-emerald-300' },
  { id: 'st_apple', name: 'Shiny Apple', emoji: '🍎', bgColor: 'bg-red-100 border-red-300' },
  { id: 'st_star', name: 'Super Star', emoji: '⭐', bgColor: 'bg-yellow-100 border-yellow-300' },
  { id: 'st_sun', name: 'Smiling Sun', emoji: '☀️', bgColor: 'bg-amber-100 border-amber-300' },
  { id: 'st_duck', name: 'Cute Duck', emoji: '🦆', bgColor: 'bg-yellow-100 border-yellow-300' },
  { id: 'st_tree', name: 'Green Tree', emoji: '🌳', bgColor: 'bg-green-100 border-green-300' },
  { id: 'st_bear', name: 'Cuddly Bear', emoji: '🐻', bgColor: 'bg-amber-200 border-amber-400' },
  { id: 'st_pizza', name: 'Yummy Pizza', emoji: '🍕', bgColor: 'bg-red-100 border-red-300' },
  { id: 'st_tiger', name: 'Brave Tiger', emoji: '🐯', bgColor: 'bg-orange-200 border-orange-400' },
  { id: 'st_lion', name: 'Majestic Lion', emoji: '🦁', bgColor: 'bg-amber-100 border-amber-400' },
  { id: 'st_rabbit', name: 'Hop Bunny', emoji: '🐰', bgColor: 'bg-pink-100 border-pink-300' },
  { id: 'st_monkey', name: 'Cheeky Monkey', emoji: '🐵', bgColor: 'bg-amber-100 border-amber-300' },
  { id: 'st_zebra', name: 'Zippy Zebra', emoji: '🦓', bgColor: 'bg-slate-100 border-slate-300' },
  { id: 'st_elephant', name: 'Ellie Elephant', emoji: '🐘', bgColor: 'bg-blue-100 border-blue-300' },
  { id: 'st_storybook', name: 'Story Explorer', emoji: '📖', bgColor: 'bg-indigo-100 border-indigo-300' }
];
