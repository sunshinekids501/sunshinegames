export type AnimalId =
  | 'giraffe'
  | 'elephant'
  | 'penguin'
  | 'lion'
  | 'frog'
  | 'duck'
  | 'monkey'
  | 'cow'
  | 'dog'
  | 'cat'
  | 'rabbit'
  | 'pig'
  | 'owl'
  | 'turtle'
  | 'bee'
  | 'whale'
  | 'bear'
  | 'kangaroo';

export interface GuessAnimalItem {
  id: AnimalId;
  name: string;
  clues: [string, string, string];
  fact: string;
  soundCue: string;
  cardBg: string;
  borderColor: string;
  accentBg: string;
}

export const GUESS_ANIMALS: GuessAnimalItem[] = [
  {
    id: 'giraffe',
    name: 'Giraffe',
    clues: [
      'I am a very tall animal.',
      'I have a very long neck.',
      'I have brown spots.'
    ],
    fact: 'Giraffes use their super long tongues to grab yummy leaves from the tops of tall trees!',
    soundCue: 'Munch, munch!',
    cardBg: 'bg-amber-50',
    borderColor: 'border-amber-300',
    accentBg: 'bg-amber-100'
  },
  {
    id: 'elephant',
    name: 'Elephant',
    clues: [
      'I am a very big animal.',
      'I have large ears.',
      'I have a long trunk.'
    ],
    fact: 'Elephants use their long trunks like a nose, a straw for drinking water, and a hand for picking up snacks!',
    soundCue: 'Pawoo!',
    cardBg: 'bg-sky-50',
    borderColor: 'border-sky-300',
    accentBg: 'bg-sky-100'
  },
  {
    id: 'penguin',
    name: 'Penguin',
    clues: [
      'I am a bird, but I cannot fly.',
      'I am a good swimmer.',
      'I live in very cold places.'
    ],
    fact: 'Penguins love to slide across the snow on their bellies like a sled!',
    soundCue: 'Squawk, squawk!',
    cardBg: 'bg-cyan-50',
    borderColor: 'border-cyan-300',
    accentBg: 'bg-cyan-100'
  },
  {
    id: 'lion',
    name: 'Lion',
    clues: [
      'I am a big wild cat.',
      'I have a fluffy furry mane around my head.',
      'I make a loud roar!'
    ],
    fact: 'Lions love to take long, cozy naps in the warm sunshine — sometimes for 18 hours a day!',
    soundCue: 'Roar!',
    cardBg: 'bg-orange-50',
    borderColor: 'border-orange-300',
    accentBg: 'bg-orange-100'
  },
  {
    id: 'frog',
    name: 'Frog',
    clues: [
      'I am small and green.',
      'I like to hop near ponds and water.',
      'I say ribbit, ribbit!'
    ],
    fact: 'Frogs can leap super far using their strong back legs — more than 20 times their own size!',
    soundCue: 'Ribbit, ribbit!',
    cardBg: 'bg-emerald-50',
    borderColor: 'border-emerald-300',
    accentBg: 'bg-emerald-100'
  },
  {
    id: 'duck',
    name: 'Duck',
    clues: [
      'I have soft feathers and a flat orange beak.',
      'I love to swim and splash in ponds.',
      'I say quack, quack!'
    ],
    fact: 'Ducks have special waterproof feathers that keep them dry even when they dive underwater!',
    soundCue: 'Quack, quack!',
    cardBg: 'bg-yellow-50',
    borderColor: 'border-yellow-300',
    accentBg: 'bg-yellow-100'
  },
  {
    id: 'monkey',
    name: 'Monkey',
    clues: [
      'I live in trees and love to climb.',
      'I have a long curly tail.',
      'I love eating sweet bananas!'
    ],
    fact: 'Some monkeys can swing from branch to branch using their tails like a fifth hand!',
    soundCue: 'Ooh ooh aah aah!',
    cardBg: 'bg-amber-50',
    borderColor: 'border-amber-400',
    accentBg: 'bg-amber-100'
  },
  {
    id: 'cow',
    name: 'Cow',
    clues: [
      'I live on a farm and eat green grass.',
      'I often have black and white spots.',
      'I give milk and say moo!'
    ],
    fact: 'Cows are very friendly animals and like to make best friends with other cows in the herd!',
    soundCue: 'Moooo!',
    cardBg: 'bg-slate-50',
    borderColor: 'border-slate-300',
    accentBg: 'bg-slate-100'
  },
  {
    id: 'dog',
    name: 'Dog',
    clues: [
      'I am a friendly pet who loves to play.',
      'I wag my tail when I am happy.',
      'I say woof, woof!'
    ],
    fact: 'Dogs have an amazing sense of smell — thousands of times stronger than ours!',
    soundCue: 'Woof, woof!',
    cardBg: 'bg-orange-50',
    borderColor: 'border-orange-300',
    accentBg: 'bg-orange-100'
  },
  {
    id: 'cat',
    name: 'Cat',
    clues: [
      'I am a soft, furry pet with pointy ears.',
      'I purr loudly when you pet me.',
      'I say meow!'
    ],
    fact: 'Cats use their long whiskers to feel what is around them, even in the dark!',
    soundCue: 'Meow!',
    cardBg: 'bg-rose-50',
    borderColor: 'border-rose-300',
    accentBg: 'bg-rose-100'
  },
  {
    id: 'rabbit',
    name: 'Rabbit',
    clues: [
      'I have two very long ears.',
      'I have a fluffy round tail and love to hop.',
      'I love munching on crunchy carrots!'
    ],
    fact: 'When rabbits feel super happy, they do a joyful little jump and twist in the air!',
    soundCue: 'Hop, hop!',
    cardBg: 'bg-pink-50',
    borderColor: 'border-pink-300',
    accentBg: 'bg-pink-100'
  },
  {
    id: 'pig',
    name: 'Pig',
    clues: [
      'I am pink and live on a farm.',
      'I have a round nose and a curly tail.',
      'I say oink, oink!'
    ],
    fact: 'Pigs love rolling in cool mud to stay comfy on hot sunny days — it works like sunscreen!',
    soundCue: 'Oink, oink!',
    cardBg: 'bg-rose-50',
    borderColor: 'border-pink-300',
    accentBg: 'bg-pink-100'
  },
  {
    id: 'owl',
    name: 'Owl',
    clues: [
      'I am a bird with big round eyes.',
      'I stay awake at night when others sleep.',
      'I say hoot, hoot!'
    ],
    fact: 'Owls can turn their heads almost all the way around to look behind them!',
    soundCue: 'Hoot, hoot!',
    cardBg: 'bg-indigo-50',
    borderColor: 'border-indigo-300',
    accentBg: 'bg-indigo-100'
  },
  {
    id: 'turtle',
    name: 'Turtle',
    clues: [
      'I walk slowly and like sunny rocks.',
      'I carry my home right on my back.',
      'I can hide inside my hard shell!'
    ],
    fact: 'A turtle’s shell is part of its body and grows bigger right along with the turtle!',
    soundCue: 'Splash!',
    cardBg: 'bg-teal-50',
    borderColor: 'border-teal-300',
    accentBg: 'bg-teal-100'
  },
  {
    id: 'bee',
    name: 'Bee',
    clues: [
      'I am a tiny flying bug with yellow and black stripes.',
      'I visit colourful flowers all day.',
      'I make sweet honey and go buzz!'
    ],
    fact: 'Bees do a little wiggle dance to tell their friends where to find the best flowers!',
    soundCue: 'Bzzzz!',
    cardBg: 'bg-yellow-50',
    borderColor: 'border-amber-300',
    accentBg: 'bg-yellow-100'
  },
  {
    id: 'whale',
    name: 'Whale',
    clues: [
      'I am the biggest animal in the ocean.',
      'I swim deep in the blue sea.',
      'I blow a tall water spout from my top!'
    ],
    fact: 'Whales sing underwater songs that can travel for miles across the ocean!',
    soundCue: 'Splashhh!',
    cardBg: 'bg-blue-50',
    borderColor: 'border-blue-300',
    accentBg: 'bg-blue-100'
  },
  {
    id: 'bear',
    name: 'Bear',
    clues: [
      'I am big, furry, and live in the forest.',
      'I love eating sweet berries and honey.',
      'I take a long cozy sleep all winter!'
    ],
    fact: 'Bears have big paws that help them climb trees and catch fish in splashing rivers!',
    soundCue: 'Grrr!',
    cardBg: 'bg-amber-50',
    borderColor: 'border-amber-400',
    accentBg: 'bg-amber-100'
  },
  {
    id: 'kangaroo',
    name: 'Kangaroo',
    clues: [
      'I have strong back legs and jump high!',
      'I carry my baby safely in a tummy pouch.',
      'I hop, hop, hop across the grass!'
    ],
    fact: 'A baby kangaroo is called a joey, and when it is born it is as tiny as a jellybean!',
    soundCue: 'Boing, boing!',
    cardBg: 'bg-orange-50',
    borderColor: 'border-orange-300',
    accentBg: 'bg-orange-100'
  }
];

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Picks 4 distinct animals for a round, guaranteeing unused animals are prioritized
 * so no secret animal repeats until the full pool of 18 animals has been exhausted.
 */
export function buildRoundChoices(usedAnimalIds: AnimalId[]): {
  choices: GuessAnimalItem[];
  resetUsedPool: boolean;
} {
  let unused = GUESS_ANIMALS.filter(a => !usedAnimalIds.includes(a.id));
  let resetUsedPool = false;

  if (unused.length === 0) {
    unused = [...GUESS_ANIMALS];
    resetUsedPool = true;
  }

  // Pick at least 1 guaranteed unused animal (or up to 4 unused animals when available)
  const shuffledUnused = shuffleArray(unused);
  const selected: GuessAnimalItem[] = shuffledUnused.slice(0, 4);

  if (selected.length < 4) {
    const remaining = shuffleArray(
      GUESS_ANIMALS.filter(a => !selected.some(s => s.id === a.id))
    );
    selected.push(...remaining.slice(0, 4 - selected.length));
  }

  return {
    choices: shuffleArray(selected),
    resetUsedPool
  };
}
